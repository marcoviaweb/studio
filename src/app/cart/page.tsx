'use client';

import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { placeholderImages } from '@/lib/data';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, itemCount } = useCart();

  const handleUpdate = (productId: string, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
        const quantity = parseInt(e.currentTarget.value, 10);
        updateQuantity(productId, quantity);
    }
  }

  if (itemCount === 0) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <ShoppingCart className="mx-auto h-24 w-24 text-muted-foreground" />
        <h1 className="mt-8 text-3xl font-bold">Tu carrito de compras está vacío</h1>
        <p className="mt-2 text-lg text-muted-foreground">Parece que aún no has agregado nada. ¡Explora nuestros productos!</p>
        <Button asChild className="mt-6">
          <Link href="/products">Ir a la tienda</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
       <nav style={{position: 'absolute', top: '100px', left: '10px', border: '1px solid black', padding: '10px'}}>
        <h3 className="font-bold">Navegación</h3>
        <ul className="space-y-2">
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/build">PC Builder</Link></li>
            <li><Link href="/account/profile">Profile</Link></li>
        </ul>
      </nav>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Tu Carrito ({itemCount} {itemCount === 1 ? 'artículo' : 'artículos'})</h1>
      </div>
      <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-0">
              <ul className="divide-y">
                {cartItems.map(item => {
                  const image = placeholderImages.find(img => item.product.images.includes(img.id));
                  return (
                    <li key={item.product.id} className="flex items-center p-4">
                      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border">
                        <Image
                          src={image?.imageUrl || 'https://picsum.photos/seed/default/100/100'}
                          alt={item.product.name}
                          fill
                          sizes="100px"
                          className="object-cover"
                        />
                      </div>
                      <div className="ml-4 flex flex-1 flex-col">
                        <div>
                          <div className="flex justify-between text-base font-medium">
                            <h3>
                              <p>{item.product.name}</p>
                            </h3>
                            <p className="ml-4">${(item.product.price * item.quantity).toFixed(2)}</p>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">{item.product.brand}</p>
                        </div>
                        <div className="flex flex-1 items-end justify-between text-sm mt-4">
                            <div className="flex items-center gap-2">
                                <label>
                                  Qty (press enter):
                                  <Input
                                      type="number"
                                      defaultValue={item.quantity}
                                      onKeyDown={(e) => handleUpdate(item.product.id, e)}
                                      className="w-20 h-9"
                                      aria-label={`Cantidad de ${item.product.name}`}
                                  />
                                </label>
                            </div>
                           {/* Remove button is gone */}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Resumen del pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Envío</span>
                <span className="text-muted-foreground">Calculado al finalizar la compra</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-lg">
                <span>Total del pedido</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild size="sm" className="w-full" style={{backgroundColor: 'green'}}>
                <Link href="/checkout-email">
                  Proceder al pago
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
