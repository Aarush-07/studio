
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import AppIcon from './icon';
import { LogIn, UserPlus, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!username || !password) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Please enter both username and password.',
      });
      setIsLoading(false);
      return;
    }
    
    // Simulate checking credentials stored in localStorage
    await new Promise(resolve => setTimeout(resolve, 500));

    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      if (user.username === username && user.password === password) {
        router.push('/home');
      } else {
        toast({
          variant: 'destructive',
          title: 'Login Failed',
          description: 'Invalid username or password. Please try again.',
        });
      }
    } else {
         toast({
          variant: 'destructive',
          title: 'No User Found',
          description: 'Please sign up to create an account.',
        });
    }
    
    setIsLoading(false);
  };
  
  const handleSignUpClick = () => {
    setIsSigningUp(true);
    // The navigation will be handled by the Link component
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="max-w-md w-full">
        <Card className="shadow-2xl border-primary/20">
          <CardHeader className="text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
              <AppIcon className="h-8 w-8" />
              <h1 className="font-headline text-2xl font-bold">AadhaarAware</h1>
            </div>
            <CardTitle className="font-headline text-3xl">Welcome Back</CardTitle>
            <CardDescription>Please sign in to access your dashboard.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                   <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing In...</>
                ) : (
                  <>
                    <LogIn className="mr-2 h-4 w-4" />
                    Sign In
                  </>
                )}
              </Button>
            </form>
            <Separator className="my-6" />
            <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Don't have an account?</p>
                <Button variant="outline" className="w-full" asChild disabled={isSigningUp} onClick={handleSignUpClick}>
                  <Link href="/signup">
                    {isSigningUp ? (
                      <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Redirecting...</>
                    ) : (
                      <><UserPlus className="mr-2 h-4 w-4" /> Sign Up</>
                    )}
                  </Link>
                </Button>
              </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
