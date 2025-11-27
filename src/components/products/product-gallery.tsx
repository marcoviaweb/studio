'use client'
import Image from 'next/image'
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { placeholderImages } from '@/lib/data';
import type { Product } from '@/lib/types';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function ProductGallery({ product }: { product: Product }) {
  const images = product.images.map(id => placeholderImages.find(p => p.id === id)).filter(Boolean);
  const [mainImage, setMainImage] = useState(images[0]);

  if (!mainImage) return null;

  return (
    <div className="grid gap-4">
        <Card>
            <CardContent className="relative aspect-square flex items-center justify-center p-0">
                <Image
                    src={mainImage.imageUrl}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain rounded-lg p-4"
                    data-ai-hint={mainImage.imageHint}
                />
            </CardContent>
        </Card>
        <div className="grid grid-cols-5 gap-4">
            {images.map((image) => (
                <button
                    key={image!.id}
                    onClick={() => setMainImage(image!)}
                    className={cn(
                        "relative aspect-square rounded-md overflow-hidden ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                        mainImage.id === image!.id && "ring-2 ring-primary"
                    )}
                >
                    <Image
                        src={image!.imageUrl}
                        alt={`Thumbnail of ${product.name}`}
                        fill
                        className="object-cover"
                        data-ai-hint={image!.imageHint}
                    />
                </button>
            ))}
        </div>
    </div>
  )
}
