'use client';

import { useState } from 'react';
import { products } from '@/lib/data';
import type { Product, CartItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';
import { placeholderImages } from '@/lib/data';
import { Cpu, MemoryStick, HardDrive, Video, Case, Power, ShoppingCart, Plus, X } from 'lucide-react';
import { useCart } from '@/context/cart-context';

type ComponentType = 'CPU' | 'Motherboard' | 'RAM' | 'GPU' | 'Case' | 'Power Supply' | 'SSD';

const componentCategories: { name: ComponentType; icon: React.ReactNode }[] = [
  { name: 'CPU', icon: <Cpu className="h-6 w-6" /> },
  { name: 'Motherboard', icon: <MemoryStick className="h-6 w-6" /> },
  { name: 'RAM', icon: <MemoryStick className="h-6 w-6" /> },
  { name: 'GPU', icon: <Video className="h-6 w-6" /> },
  { name: 'SSD', icon: <HardDrive className="h-6 w-6" /> },
  { name: 'Case', icon: <Case className="h-6 w-6" /> },
  { name: 'Power Supply', icon: <Power className="h-6 w-6" /> },
];

export default function BuildPage() {
  const [selectedComponents, setSelectedComponents] = useState<Record<ComponentType, Product | null>>({
    CPU: null,
    Motherboard: null,
    RAM: null,
    GPU: null,
    Case: null,
    'Power Supply': null,
    SSD: null,
  });

  const { addToCart } = useCart();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSelectComponent = (componentType: ComponentType, product: Product) => {
    setSelectedComponents(prev => ({ ...prev, [componentType]: product }));
    setIsDialogOpen(false);
  };

  const handleRemoveComponent = (componentType: ComponentType) => {
    setSelectedComponents(prev => ({ ...prev, [componentType]: null }));
  };

  const totalPrice = Object.values(selectedComponents).reduce((total, product) => {
    return total + (product?.price || 0);
  }, 0);

  const handleAddBuildToCart = () => {
    Object.values(selectedComponents).forEach(product => {
      if (product) {
        addToCart(product, 1);
      }
    });
  };

  const isBuildComplete = Object.values(selectedComponents).every(p => p !== null);

  const getProductsForCategory = (category: ComponentType) => {
    return products.filter(p => p.category === category);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">PC Builder</h1>
        <p className="mt-2 text-lg text-muted-foreground">Create your custom PC build step-by-step.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {componentCategories.map(({ name, icon }) => {
            const selected = selectedComponents[name];
            return (
              <Card key={name} className="overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between p-4 bg-muted/50">
                  <div className="flex items-center gap-4">
                    {icon}
                    <CardTitle className="text-xl">{name}</CardTitle>
                  </div>
                  {selected ? (
                     <Button variant="ghost" size="icon" onClick={() => handleRemoveComponent(name)}>
                        <X className="h-5 w-5" />
                     </Button>
                  ) : (
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Plus className="mr-2 h-4 w-4" />
                          Choose
                        </Button>
                      </DialogTrigger>
                       <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
                        <DialogHeader>
                          <DialogTitle>Choose a {name}</DialogTitle>
                        </DialogHeader>
                        <ScrollArea className="flex-grow pr-6 -mr-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-4">
                            {getProductsForCategory(name).map(product => {
                                const image = placeholderImages.find(img => product.images.includes(img.id));
                                return (
                                <Card key={product.id} className="flex flex-col">
                                    <CardContent className="p-4 flex-grow">
                                        <div className="relative aspect-square mb-4">
                                            <Image
                                                src={image?.imageUrl || 'https://picsum.photos/seed/default/200/200'}
                                                alt={product.name}
                                                fill
                                                className="object-contain rounded-md"
                                            />
                                        </div>
                                        <h3 className="font-semibold text-sm h-10 line-clamp-2">{product.name}</h3>
                                        <p className="text-xs text-muted-foreground">{product.brand}</p>
                                    </CardContent>
                                    <CardFooter className="p-4 pt-0 flex justify-between items-center">
                                        <p className="font-bold text-sm">${product.price.toFixed(2)}</p>
                                        <Button size="sm" onClick={() => handleSelectComponent(name, product)}>Select</Button>
                                    </CardFooter>
                                </Card>
                                )
                            })}
                          </div>
                        </ScrollArea>
                      </DialogContent>
                    </Dialog>
                  )}
                </CardHeader>
                {selected && (
                  <CardContent className="p-4 flex items-center gap-4">
                     <div className="relative h-20 w-20 flex-shrink-0">
                        <Image
                            src={placeholderImages.find(img => selected.images.includes(img.id))?.imageUrl || 'https://picsum.photos/seed/default/80/80'}
                            alt={selected.name}
                            fill
                            className="object-contain rounded-md"
                        />
                     </div>
                     <div className="flex-grow">
                        <p className="font-semibold">{selected.name}</p>
                        <p className="text-sm text-muted-foreground">{selected.brand}</p>
                     </div>
                     <p className="text-lg font-bold">${selected.price.toFixed(2)}</p>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>

        <aside className="lg:col-span-1 sticky top-24 self-start">
          <Card>
            <CardHeader>
              <CardTitle>Build Summary</CardTitle>
              <CardDescription>Your selected components.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {componentCategories.map(({ name }) => (
                  <li key={name} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{name}</span>
                    <span className={`font-medium ${selectedComponents[name] ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {selectedComponents[name]?.price ? `$${selectedComponents[name]?.price.toFixed(2)}` : 'Not selected'}
                    </span>
                  </li>
                ))}
              </ul>
              <Separator className="my-4" />
              <div className="flex justify-between font-bold text-xl">
                <span>Total Price</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                size="lg"
                className="w-full"
                onClick={handleAddBuildToCart}
                disabled={!isBuildComplete}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add Build to Cart
              </Button>
            </CardFooter>
          </Card>
        </aside>
      </div>
    </div>
  );
}
