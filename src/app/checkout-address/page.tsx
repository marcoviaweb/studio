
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
  address: z.string(),
});
type FormValues = z.infer<typeof schema>;

export default function CheckoutAddressPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { address: '' },
  });

  const onSubmit = (data: FormValues) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('address', data.address);
    router.push(`/checkout-city?${params.toString()}`);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-lg">
        <h1 className="text-3xl font-bold tracking-tight mb-8">Paso 3: Dirección</h1>
         <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <Card>
                <CardHeader><CardTitle>Dirección</CardTitle></CardHeader>
                <CardContent>
                   <FormField control={form.control} name="address" render={({ field }) => (<FormItem><FormLabel>Dirección</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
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
