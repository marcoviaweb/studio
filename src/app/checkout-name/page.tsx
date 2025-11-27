
'use client';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';

const schema = z.object({
  firstName: z.string(),
  lastName: z.string(),
});
type FormValues = z.infer<typeof schema>;

export default function CheckoutNamePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email');

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { firstName: '', lastName: '' },
  });

  const onSubmit = (data: FormValues) => {
    const params = new URLSearchParams();
    params.set('email', email || '');
    params.set('firstName', data.firstName);
    params.set('lastName', data.lastName);
    router.push(`/checkout-address?${params.toString()}`);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-lg">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Paso 2: Nombre</h1>
         <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <Card>
                <CardHeader><CardTitle>Nombre Completo</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                   <div className="grid sm:grid-cols-2 gap-4">
                     <FormField control={form.control} name="firstName" render={({ field }) => (<FormItem><FormLabel>Nombre</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="lastName" render={({ field }) => (<FormItem><FormLabel>Apellido</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                   </div>
                </CardContent>
              </Card>
              <Button type="submit" size="lg" className="w-full">
                Siguiente
              </Button>
            </form>
          </FormProvider>
    </div>
  );
}
