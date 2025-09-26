
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getDocumentChecklist } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FileCheck, Loader2, Sparkles, AlertCircle, ListChecks, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import Link from 'next/link';

const formSchema = z.object({
  scholarshipName: z.string().min(3, { message: 'Scholarship name is required.' }),
  state: z.string().min(2, { message: 'State is required.' }),
  category: z.enum(['General', 'OBC', 'SC', 'ST', 'EWS']),
});

type Document = {
  name: string;
  description: string;
  issuingAuthority: string;
};

export default function DocumentAssistantPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [documents, setDocuments] = useState<Document[]>([]);
  const { toast } = useToast();
  const { language } = useLanguage();
  const langContent = content[language];
  const [isRedirecting, setIsRedirecting] = useState(false);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      scholarshipName: '',
      state: '',
      category: 'General',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setHasSearched(true);
    setDocuments([]);
    const result = await getDocumentChecklist(values);
    setIsLoading(false);

    if (result.success && result.documents) {
        setDocuments(result.documents);
        if (result.documents.length === 0) {
            toast({
                variant: 'default',
                title: langContent.docAssistantNoSpecificDocsTitle,
                description: langContent.docAssistantNoSpecificDocsDesc,
              });
             // Provide a general list as a fallback
            setDocuments([
                { name: langContent.docAssistantFallback1Name, description: langContent.docAssistantFallback1Desc, issuingAuthority: 'UIDAI' },
                { name: langContent.docAssistantFallback2Name, description: langContent.docAssistantFallback2Desc, issuingAuthority: 'Tahsildar Office' },
                { name: langContent.docAssistantFallback3Name, description: langContent.docAssistantFallback3Desc, issuingAuthority: 'School/College' },
                { name: langContent.docAssistantFallback4Name, description: langContent.docAssistantFallback4Desc, issuingAuthority: 'Bank' },
            ]);
        }
    } else {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error || 'An unknown error occurred.',
      });
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button variant="outline" asChild className="mb-4" disabled={isRedirecting} onClick={() => setIsRedirecting(true)}>
            <Link href="/home">
              {isRedirecting ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Redirecting...</>
              ) : (
                <><ArrowLeft className="mr-2 h-4 w-4" /> Back to Home</>
              )}
            </Link>
        </Button>
        <Card className="shadow-lg border-primary/20 border-2">
            <CardHeader className="items-center text-center">
                <CardTitle className="font-headline text-3xl font-bold md:text-4xl flex items-center gap-3">
                    <FileCheck className="h-8 w-8 text-primary" />
                    {langContent.docAssistantTitle}
                </CardTitle>
                <CardDescription className="max-w-2xl mx-auto text-lg">
                    {langContent.docAssistantDescription}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <FormField
                                control={form.control}
                                name="scholarshipName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>{langContent.docAssistantFormScholarshipName}</FormLabel>
                                    <FormControl>
                                        <Input placeholder={langContent.docAssistantFormScholarshipPlaceholder} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                             <FormField
                                control={form.control}
                                name="state"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>{langContent.docAssistantFormStateName}</FormLabel>
                                    <FormControl>
                                        <Input placeholder={langContent.docAssistantFormStatePlaceholder} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="category"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>{langContent.docAssistantFormCategoryName}</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder={langContent.docAssistantFormCategoryPlaceholder} />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                        <SelectItem value="General">General</SelectItem>
                                        <SelectItem value="OBC">OBC</SelectItem>
                                        <SelectItem value="SC">SC</SelectItem>
                                        <SelectItem value="ST">ST</SelectItem>
                                        <SelectItem value="EWS">EWS</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="flex justify-center">
                            <Button type="submit" size="lg" disabled={isLoading}>
                                {isLoading ? (
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" />{langContent.docAssistantGeneratingButton}</>
                                ) : (
                                    <><Sparkles className="mr-2 h-4 w-4" />{langContent.docAssistantGenerateButton}</>
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>

                {hasSearched && (
                    <div className="mt-8">
                        <Separator className="my-6" />
                        {isLoading ? (
                            <>
                                <h3 className="text-2xl font-bold text-center mb-6">{langContent.docAssistantGeneratingTitle}</h3>
                                <div className="space-y-4 max-w-2xl mx-auto">
                                    {[...Array(3)].map((_, i) => (
                                        <div key={i} className="p-4 border rounded-lg h-[98px] flex items-start gap-4">
                                            <Skeleton className="h-8 w-8 rounded-full mt-1" />
                                            <div className="flex-1 space-y-2">
                                                <Skeleton className="h-5 w-1/2" />
                                                <Skeleton className="h-4 w-full" />
                                                <Skeleton className="h-4 w-3/4" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : documents.length > 0 ? (
                            <>
                                <h3 className="text-2xl font-bold text-center mb-6">{langContent.docAssistantChecklistTitle}</h3>
                                <ul className="space-y-4 max-w-2xl mx-auto">
                                    {documents.map((doc, index) => (
                                        <li key={index} className="flex items-start gap-4 p-4 border rounded-lg bg-muted/20">
                                            <div className="flex-shrink-0 h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center mt-1">
                                                <ListChecks className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-primary">{doc.name}</h4>
                                                <p className="text-sm text-muted-foreground">{doc.description}</p>
                                                <p className="text-xs mt-1">
                                                    <span className="font-semibold">{langContent.docAssistantIssuingAuthority}:</span> {doc.issuingAuthority}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <Alert variant="destructive" className="max-w-md mx-auto">
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>{langContent.docAssistantFailureTitle}</AlertTitle>
                                <AlertDescription>
                                    {langContent.docAssistantFailureDesc}
                                </AlertDescription>
                            </Alert>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
