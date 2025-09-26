
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { askAssistant, transcribeAndAsk } from "@/app/actions";
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Bot, User, SendHorizonal, Loader2, Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  prompt: z.string(),
});

type Message = {
  role: "user" | "assistant" | "loading";
  content: string;
};

type RecordingStatus = "idle" | "recording" | "processing";

export default function AiAssistant() {
  const { language } = useLanguage();
  const langContent = content[language];
  
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: langContent.aiAssistantWelcome,
    },
  ]);
  const [recordingStatus, setRecordingStatus] = useState<RecordingStatus>("idle");
  const [micError, setMicError] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: "assistant", content: langContent.aiAssistantWelcome }]);
  }, [language, langContent.aiAssistantWelcome]);

  useEffect(() => {
    if (micError) {
      toast({
        variant: "destructive",
        title: "Microphone Error",
        description: "Could not access microphone. Please check your browser permissions and try again.",
      });
      setMicError(false); // Reset the error state
    }
  }, [micError, toast]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });
  const isLoading = form.formState.isSubmitting || recordingStatus === 'processing';

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleStartRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          if (base64Audio) {
            await handleAudioSubmit(base64Audio);
          }
        };
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current.start();
      setRecordingStatus("recording");
    } catch (error) {
      console.error("Error accessing microphone:", error);
      setMicError(true);
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && recordingStatus === "recording") {
      mediaRecorderRef.current.stop();
      setRecordingStatus("processing");
    }
  };
  
  const handleAudioSubmit = async (audioDataUri: string) => {
    setMessages((prev) => [
      ...prev,
      { role: "user", content: `🎤 ${langContent.aiAssistantCardTitle}...` },
      { role: "loading", content: "" },
    ]);
    
    const result = await transcribeAndAsk(audioDataUri, language);

    setMessages((prev) => {
      const newMessages = [...prev];
      const userMessageIndex = newMessages.length - 2;
      const loadingMessageIndex = newMessages.length - 1;

      if (result.success && result.answer && result.transcription) {
        newMessages[userMessageIndex] = {
          role: "user",
          content: result.transcription,
        };
        newMessages[loadingMessageIndex] = {
          role: "assistant",
          content: result.answer,
        };
      } else {
        // Remove user placeholder and loading indicator on failure
        newMessages.splice(userMessageIndex, 2);
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error || "An unknown error occurred. Please try again.",
        });
      }
      return newMessages;
    });

    setRecordingStatus("idle");
  }

  async function onTextSubmit(values: z.infer<typeof formSchema>) {
    const userInput = values.prompt;
    if (!userInput) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userInput },
      { role: "loading", content: "" },
    ]);
    form.reset({ prompt: '' });

    const result = await askAssistant(userInput, language);

    setMessages((prev) => {
        const newMessages = [...prev];
        const loadingMessageIndex = newMessages.length - 1;

        if (result.success && result.answer) {
            newMessages[loadingMessageIndex] = {
            role: "assistant",
            content: result.answer as string,
            };
        } else {
            // Remove loading indicator on failure
            newMessages.splice(loadingMessageIndex, 1);
            toast({
                variant: "destructive",
                title: "Error",
                description:
                result.error || "An unknown error occurred. Please try again.",
            });
        }
        return newMessages;
    });
  }

  const MicButton = () => {
    if (recordingStatus === "recording") {
      return (
        <Button size="icon" onClick={handleStopRecording} className="bg-red-500 hover:bg-red-600">
          <MicOff className="h-4 w-4" />
          <span className="sr-only">Stop Recording</span>
        </Button>
      );
    }
    if (recordingStatus === "processing") {
      return (
        <Button size="icon" disabled>
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="sr-only">Processing Audio</span>
        </Button>
      );
    }
    return (
      <Button size="icon" type="button" onClick={handleStartRecording}>
        <Mic className="h-4 w-4" />
        <span className="sr-only">Record Audio</span>
      </Button>
    );
  };


  return (
    <section id="ai-assistant" className="w-full">
        <h2 className="font-headline text-3xl font-bold text-center md:text-4xl">{langContent.aiAssistantTitle}</h2>
        <p className="mt-4 max-w-2xl mx-auto text-center text-lg text-muted-foreground">
          {langContent.aiAssistantDescription}
        </p>
      <div className="mt-12 max-w-3xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              {langContent.aiAssistantCardTitle}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] flex flex-col">
              <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
                <div className="space-y-6">
                  {messages.map((message, index) => (
                    <div
                      key={index}
                      className={cn("flex items-start gap-3", {
                        "justify-end": message.role === "user",
                      })}
                    >
                      {message.role === "assistant" && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary text-primary-foreground">
                            <Bot className="h-5 w-5" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      {message.role !== 'loading' ? (
                      <div
                        className={cn(
                          "max-w-xs md:max-w-md rounded-lg px-4 py-3 text-sm",
                          {
                            "bg-primary text-primary-foreground":
                              message.role === "user",
                            "bg-muted": message.role === "assistant",
                          }
                        )}
                      >
                        {message.content}
                      </div>
                      ) : (
                        <div className="bg-muted rounded-lg px-4 py-3 flex items-center space-x-2">
                           <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                           <span className="text-sm text-muted-foreground">Thinking...</span>
                        </div>
                      )}
                      {message.role === "user" && (
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            <User className="h-5 w-5" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="mt-4">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onTextSubmit)}
                    className="flex items-center gap-2"
                  >
                    <FormField
                      control={form.control}
                      name="prompt"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input
                              placeholder={recordingStatus === 'recording' ? 'Recording... click mic to stop.' : langContent.aiAssistantPlaceholder}
                              {...field}
                              disabled={isLoading}
                              autoComplete="off"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="icon" disabled={isLoading || !form.watch('prompt')}>
                        <SendHorizonal className="h-4 w-4" />
                      <span className="sr-only">Send</span>
                    </Button>
                    <MicButton />
                  </form>
                </Form>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
