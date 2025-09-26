
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { checkScholarshipEligibility } from '@/app/actions';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ExternalLink, Loader2, Sparkles, ArrowLeft, SearchX } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/hooks/use-language';
import { content } from '@/lib/language-content';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  state: z.string().min(1, { message: 'State is required.' }),
  annualIncome: z.coerce.number().min(0, { message: 'Income must be a positive number.' }),
  category: z.enum(['General', 'OBC', 'SC', 'ST', 'EWS']),
  religion: z.string().min(1, { message: 'Religion is required.' }),
  isMinority: z.boolean().default(false),
  isDisabled: z.boolean().default(false),
  gender: z.enum(['Male', 'Female', 'Other']),
  course: z.string().min(1, { message: 'Course is required.' }),
});

type Scholarship = {
  name: string;
  description: string;
  url: string;
};

export default function ScholarshipCheckerPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [scholarships, setScholarships] = useState<Scholarship[]>([]);
  const { toast } = useToast();
  const { language } = useLanguage();
  const langContent = content[language];
  const [isRedirecting, setIsRedirecting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      state: '',
      annualIncome: 50000,
      category: 'General',
      religion: '',
      isMinority: false,
      isDisabled: false,
      gender: 'Male',
      course: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setHasSearched(true);
    setScholarships([]);
    const result = await checkScholarshipEligibility(values);
    setIsLoading(false);

    if (result.success && result.scholarships) {
        setScholarships(result.scholarships);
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
            <CardHeader>
            <CardTitle className="font-headline text-3xl font-bold text-center md:text-4xl">{langContent.scholarshipCheckerTitle}</CardTitle>
            <CardDescription className="max-w-2xl mx-auto text-center text-lg">
                {langContent.scholarshipCheckerDescription}
            </CardDescription>
            </CardHeader>
            <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <FormField
                    control={form.control}
                    name="state"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>State/UT</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Kerala" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="annualIncome"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Annual Family Income (₹)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 80000" {...field} />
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
                    <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="religion"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Religion</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Hindu" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="course"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Course of Study</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., B.Tech Computer Science" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="isMinority"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 mt-9">
                        <div className="space-y-0.5">
                            <FormLabel>Are you a minority?</FormLabel>
                        </div>
                        <FormControl>
                            <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            />
                        </FormControl>
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="isDisabled"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 mt-9">
                        <div className="space-y-0.5">
                            <FormLabel>Have a disability?</FormLabel>
                        </div>
                        <FormControl>
                            <Switch
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            />
                        </FormControl>
                        </FormItem>
                    )}
                    />
                </div>
                <div className="flex justify-center">
                    <Button type="submit" size="lg" disabled={isLoading}>
                    {isLoading ? (
                        <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Checking...
                        </>
                    ) : (
                        <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Check Eligibility
                        </>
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
                            <h3 className="text-2xl font-bold text-center mb-6">Finding Scholarships...</h3>
                            <div className="space-y-4">
                                <div className="p-4 border rounded-lg h-[76px]"><Skeleton className="h-5 w-3/4" /><Skeleton className="h-4 w-full mt-2" /></div>
                                <div className="p-4 border rounded-lg h-[76px]"><Skeleton className="h-5 w-2/3" /><Skeleton className="h-4 w-full mt-2" /></div>
                            </div>
                        </>
                    ) : scholarships.length > 0 ? (
                        <>
                            <h3 className="text-2xl font-bold text-center mb-6">Eligible Scholarships</h3>
                            <div className="space-y-4">
                                {scholarships.map((scholarship, index) => (
                                    <a 
                                        key={index} 
                                        href={scholarship.url} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="block p-4 border rounded-lg shadow-sm bg-muted/20 hover:bg-accent hover:border-primary transition-all group"
                                    >
                                        <h4 className="font-bold text-primary flex items-center">
                                            {scholarship.name}
                                            <ExternalLink className="ml-2 h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </h4>
                                        <p className="text-muted-foreground text-sm">{scholarship.description}</p>
                                    </a>
                                ))}
                            </div>
                        </>
                    ) : (
                        <Alert className="max-w-md mx-auto">
                            <SearchX className="h-4 w-4" />
                            <AlertTitle>No Scholarships Found</AlertTitle>
                            <AlertDescription>
                                Based on the details provided, we couldn't find any matching scholarships at the moment. You can try adjusting your criteria or check official portals directly.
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

    

    