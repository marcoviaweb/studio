import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Product } from '@/lib/types';
import { placeholderImages } from '@/lib/data';
import { Badge } from '@/components/ui/badge';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  const image = placeholderImages.find(img => product.images.includes(img.id));
  
  return (
    <Card className="flex flex-col overflow-hidden h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 border-b">
        <Link href={`/products/${product.id}`} className="block">
          <div className="aspect-square relative">
            <Image
              src={image?.imageUrl || 'https://picsum.photos/seed/default/400/400'}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
              data-ai-hint={image?.imageHint || 'product photo'}
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="flex-grow p-4 space-y-2 flex flex-col">
        <div className="flex-grow space-y-2">
            <Badge variant="secondary">{product.category}</Badge>
            <h3 className="text-base font-semibold leading-tight h-10">
            <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors line-clamp-2">
                {product.name}
            </Link>
            </h3>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.round(product.avgRating) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
                />
                ))}
            </div>
            <span>({product.reviews.length})</span>
            </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-4 pt-0">
        <p className="text-xl font-bold">${product.price.toFixed(2)}</p>
        <Button asChild size="sm">
          <Link href={`/products/${product.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
