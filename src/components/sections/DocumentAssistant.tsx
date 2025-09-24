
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
import { FileCheck, Loader2, Sparkles, AlertCircle, ListChecks } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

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

export default function DocumentAssistant() {
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [documents, setDocuments] = useState<Document[]>([]);
  const { toast } = useToast();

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
                title: 'No Specific Documents Found',
                description: "The AI couldn't determine specific documents. Here is a general list.",
              });
             // Provide a general list as a fallback
            setDocuments([
                { name: 'Aadhaar Card', description: 'Primary identity proof.', issuingAuthority: 'UIDAI' },
                { name: 'Domicile Certificate', description: 'Proof of residence in the state.', issuingAuthority: 'Tahsildar Office' },
                { name: 'Previous Year Mark Sheets', description: 'Academic performance records.', issuingAuthority: 'School/College' },
                { name: 'Bank Passbook', description: 'Front page showing account details.', issuingAuthority: 'Bank' },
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
    <section id="document-assistant" className="w-full">
        <Card className="shadow-lg">
            <CardHeader className="items-center text-center">
                <CardTitle className="font-headline text-3xl font-bold md:text-4xl flex items-center gap-3">
                    <FileCheck className="h-8 w-8 text-primary" />
                    AI Document Assistant
                </CardTitle>
                <CardDescription className="max-w-2xl mx-auto text-lg">
                    Enter scholarship details to get a personalized checklist of required documents.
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
                                    <FormLabel>Scholarship Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Post-Matric Scholarship" {...field} />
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
                                    <FormLabel>State/UT</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Karnataka" {...field} />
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
                                    <FormLabel>Category</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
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
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating Checklist...</>
                                ) : (
                                    <><Sparkles className="mr-2 h-4 w-4" />Get Document Checklist</>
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
                                <h3 className="text-2xl font-bold text-center mb-6">Generating your checklist...</h3>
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
                                <h3 className="text-2xl font-bold text-center mb-6">Your Document Checklist</h3>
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
                                                    <span className="font-semibold">Issuing Authority:</span> {doc.issuingAuthority}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <Alert variant="destructive" className="max-w-md mx-auto">
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>Checklist Generation Failed</AlertTitle>
                                <AlertDescription>
                                    We couldn't generate a document checklist at this time. Please try again or check the official scholarship portal.
                                </AlertDescription>
                            </Alert>
                        )}
                    </div>
                )}
            </CardContent>
        </Card>
    </section>
  );
}
