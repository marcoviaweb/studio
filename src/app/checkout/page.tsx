'use client';

import { useCart } from '@/context/cart-context';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import Image from 'next/image';
import Link from 'next/link';
import { placeholderImages } from '@/lib/data';

const checkoutSchema = z.object({
  payment: z.object({
    cardNumber: z.string(),
    expiryDate: z.string(),
    cvc: z.string(),
  }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();

  const email = searchParams.get('email');
  const firstName = searchParams.get('firstName');
  const lastName = searchParams.get('lastName');
  const address = searchParams.get('address');
  const city = searchParams.get('city');
  const postalCode = searchParams.get('postalCode');
  
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      payment: { cardNumber: '', expiryDate: '', cvc: '' },
    },
  });

  const onSubmit = (data: CheckoutFormValues) => {
    console.log('Checkout data:', data);
    console.log('User info', { email, firstName, lastName, address, city, postalCode });
    // Here you would typically process the payment
    clearCart();
    router.push('/order-confirmation');
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto text-center py-20">
        <h1 className="text-2xl font-bold">Tu carrito está vacío.</h1>
        <Button asChild className="mt-4">
            <Link href="/products">Volver a la tienda</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold tracking-tight mb-8">Paso 5: Pago</h1>
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              
               <Card>
                <CardHeader><CardTitle>Información de Pago</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <FormField control={form.control} name="payment.cardNumber" render={({ field }) => (<FormItem><FormLabel>Número de Tarjeta</FormLabel><FormControl><Input placeholder="0000 0000 0000 0000" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="payment.expiryDate" render={({ field }) => (<FormItem><FormLabel>Vencimiento (MM/AA)</FormLabel><FormControl><Input placeholder="MM/AA" {...field} /></FormControl><FormMessage /></FormItem>)} />
                    <FormField control={form.control} name="payment.cvc" render={({ field }) => (<FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder="123" {...field} /></FormControl><FormMessage /></FormItem>)} />
                  </div>
                </CardContent>
              </Card>

              <Button type="submit" size="lg" className="w-full" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Procesando...' : `Pagar $${cartTotal.toFixed(2)}`}
              </Button>
            </form>
          </FormProvider>
        </div>
        <div className="bg-muted/50 rounded-lg p-6 lg:p-8">
            <h2 className="text-xl font-semibold mb-6">Tu Pedido</h2>
            <ul className="space-y-4">
                {cartItems.map(item => {
                    const image = placeholderImages.find(img => item.product.images.includes(img.id));
                    return (
                        <li key={item.product.id} className="flex items-center justify-between">
                             <div className="flex items-center gap-4">
                                 <div className="relative h-16 w-16 rounded-md border overflow-hidden">
                                    <Image src={image?.imageUrl || 'invalid-url'} alt={item.product.name} fill objectFit="cover" />
                                 </div>
                                 <div>
                                     <p className="font-medium">{item.product.name}</p>
                                     <p className="text-sm text-muted-foreground">Cantidad: {item.quantity}</p>
                                 </div>
                             </div>
                             <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                        </li>
                    )
                })}
            </ul>
            <Separator className="my-6" />
            <div className="space-y-2">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span>Envío</span>
                    <span>Gratis</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
