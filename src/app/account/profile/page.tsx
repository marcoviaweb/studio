
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useUser, useFirestore, useMemoFirebase, useDoc, updateDocumentNonBlocking } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import Link from 'next/link';

const profileSchema = z.object({
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [genericError, setGenericError] = useState('');

  const userDocRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<ProfileFormValues>(userDocRef);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
    },
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

  useEffect(() => {
    if (userProfile) {
      form.reset({
        firstName: userProfile.firstName,
        lastName: userProfile.lastName,
        email: user?.email || '',
      });
    }
  }, [userProfile, user, form]);

  const onSubmit = async (data: ProfileFormValues) => {
    if (!userDocRef) return;

    if (!data.firstName || !data.lastName) {
        setGenericError("Uno o más campos son inválidos");
        return;
    }
    setGenericError('');
    setIsSubmitting(true);
    
    const updatedData = {
        firstName: data.firstName,
        lastName: data.lastName,
        updatedAt: new Date().toISOString(),
    };

    updateDocumentNonBlocking(userDocRef, updatedData);
    
    toast({
        title: 'Profile Updated',
        description: 'Your profile information has been successfully updated.',
    });

    setIsSubmitting(false);
  };
  
  const isLoading = isUserLoading || isProfileLoading;

  if (isLoading) {
      return (
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <Card className="max-w-2xl mx-auto">
                  <CardHeader>
                      <Skeleton className="h-8 w-48" />
                      <Skeleton className="h-4 w-64 mt-2" />
                  </CardHeader>
                  <CardContent className="space-y-6">
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                      </div>
                       <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                      </div>
                       <div className="space-y-2">
                        <Skeleton className="h-4 w-24" />
                        <Skeleton className="h-10 w-full" />
                      </div>
                      <Skeleton className="h-10 w-32" />
                  </CardContent>
              </Card>
          </div>
      )
  }

  if (!user) {
    return null; // or a redirect component
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav style={{position: 'fixed', right: '10px', top: '100px', border: '1px solid black', padding: '10px'}}>
        <h3 className="font-bold">Navegación</h3>
        <ul className="space-y-2">
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/build">PC Builder</Link></li>
            <li><Link href="/cart">Cart</Link></li>
        </ul>
      </nav>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle>My Profile</CardTitle>
          <CardDescription>Manage your personal information.</CardDescription>
        </CardHeader>
        <CardContent>
            {genericError && <div style={{color: 'red', border: '1px solid red', padding: '10px', marginBottom: '1rem'}}>{genericError}</div>}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <div className="grid sm:grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        {/* <FormMessage /> */}
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        {/* <FormMessage /> */}
                    </FormItem>
                    )}
                />
               </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} readOnly disabled className="bg-muted" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <a href="#" onClick={(e) => { e.preventDefault(); form.handleSubmit(onSubmit)(); }} style={{textDecoration: 'underline', color: 'blue'}}>
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </a>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}

