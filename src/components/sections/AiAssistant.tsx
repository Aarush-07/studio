
"use client";

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { askAssistant } from "@/app/actions";
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bot, User, SendHorizonal, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  prompt: z.string().min(1, "Please enter a question."),
});

type Message = {
  role: "user" | "assistant" | "loading";
  content: string;
};

export default function AiAssistant() {
  const { language } = useLanguage();
  const langContent = content[language];
  
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: langContent.aiAssistantWelcome,
    },
  ]);
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: "assistant", content: langContent.aiAssistantWelcome }]);
  }, [language, langContent.aiAssistantWelcome]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: "",
    },
  });
  const isLoading = form.formState.isSubmitting;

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

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const userInput = values.prompt;
    setMessages((prev) => [
      ...prev,
      { role: "user", content: userInput },
      { role: "loading", content: "" },
    ]);
    form.reset();

    const result = await askAssistant(userInput, language);

    if (result.success && result.answer) {
      setMessages((prev) => {
        const newMessages = [...prev];
        newMessages[newMessages.length - 1] = {
          role: "assistant",
          content: result.answer as string,
        };
        return newMessages;
      });
    } else {
      setMessages((prev) => {
         const newMessages = [...prev];
        newMessages.pop(); // remove loading indicator
        return newMessages;
      });
      toast({
        variant: "destructive",
        title: "Error",
        description:
          result.error || "An unknown error occurred. Please try again.",
      });
    }
  }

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
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="flex items-center gap-2"
                  >
                    <FormField
                      control={form.control}
                      name="prompt"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormControl>
                            <Input
                              placeholder={langContent.aiAssistantPlaceholder}
                              {...field}
                              disabled={isLoading}
                              autoComplete="off"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <Button type="submit" size="icon" disabled={isLoading}>
                      {isLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <SendHorizonal className="h-4 w-4" />
                      )}
                      <span className="sr-only">Send</span>
                    </Button>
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
