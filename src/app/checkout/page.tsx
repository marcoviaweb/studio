'use client';

import { useCart } from '@/context/cart-context';
import { useRouter } from 'next/navigation';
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
  email: z.string().email({ message: 'Por favor ingrese un correo electrónico válido.' }),
  shipping: z.object({
    firstName: z.string().min(1, { message: 'El nombre es obligatorio.' }),
    lastName: z.string().min(1, { message: 'El apellido es obligatorio.' }),
    address: z.string().min(1, { message: 'La dirección es obligatoria.' }),
    city: z.string().min(1, { message: 'La ciudad es obligatoria.' }),
    postalCode: z.string().min(1, { message: 'El código postal es obligatorio.' }),
  }),
  payment: z.object({
    cardNumber: z.string().length(16, { message: 'El número de tarjeta debe tener 16 dígitos.' }),
    expiryDate: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, { message: 'La fecha debe estar en formato MM/AA.' }),
    cvc: z.string().length(3, { message: 'El CVC debe tener 3 dígitos.' }),
  }),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const router = useRouter();
  
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: '',
      shipping: { firstName: '', lastName: '', address: '', city: '', postalCode: '' },
      payment: { cardNumber: '', expiryDate: '', cvc: '' },
    },
  });

  const onSubmit = (data: CheckoutFormValues) => {
    console.log('Checkout data:', data);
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
      <h1 className="text-3xl font-bold tracking-tight mb-8">Pagar</h1>
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <Card>
                <CardHeader><CardTitle>Información de Contacto</CardTitle></CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Correo Electrónico</FormLabel>
                        <FormControl><Input placeholder="tu@email.com" {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Dirección de Envío</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                   <div className="grid sm:grid-cols-2 gap-4">
                     <FormField control={form.control} name="shipping.firstName" render={({ field }) => (<FormItem><FormLabel>Nombre</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="shipping.lastName" render={({ field }) => (<FormItem><FormLabel>Apellido</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                   </div>
                   <FormField control={form.control} name="shipping.address" render={({ field }) => (<FormItem><FormLabel>Dirección</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                   <div className="grid sm:grid-cols-2 gap-4">
                     <FormField control={form.control} name="shipping.city" render={({ field }) => (<FormItem><FormLabel>Ciudad</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                     <FormField control={form.control} name="shipping.postalCode" render={({ field }) => (<FormItem><FormLabel>Código Postal</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>)} />
                   </div>
                </CardContent>
              </Card>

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
                                    <Image src={image?.imageUrl || 'https://picsum.photos/seed/default/64/64'} alt={item.product.name} fill objectFit="cover" />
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
