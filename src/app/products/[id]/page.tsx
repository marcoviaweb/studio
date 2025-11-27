import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Separator } from '@/components/ui/separator';
import { Star } from 'lucide-react';
import { ProductGallery } from '@/components/products/product-gallery';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import type { Review, Product } from '@/lib/types';
import { ProductDetailClient } from '@/components/products/product-detail-client';


function ProductReviews({ reviews }: { reviews: Review[] }) {
    if (!reviews || reviews.length === 0) {
        return (
            <div className="text-center py-8 bg-card rounded-lg">
                <p className="text-muted-foreground">No reviews yet for this product.</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {reviews.map(review => (
                <Card key={review.id}>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-base">{review.author}</CardTitle>
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`} />
                                        ))}
                                    </div>
                                    <span>on {new Date(review.date).toLocaleDateString()}</span>
                                </div>
                            </div>
                             {review.verifiedPurchase && <Badge variant="secondary">Verified Purchase</Badge>}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{review.comment}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div style={{border: '1px dashed red', padding: '1rem', marginBottom: '1rem'}}>
          <h3 className="font-bold">Información irrelevante</h3>
          <p>Temperatura del servidor: 34°C</p>
          <p>Precio de la acción (ACME): $543.21</p>
          <marquee style={{backgroundColor: 'yellow', color: 'red', fontWeight: 'bold'}}>OFERTA ESPECIAL SOLO HOY!!!</marquee>
      </div>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <ProductGallery product={product} />
        </div>
        <ProductDetailClient product={product} />
      </div>
      
      <div className="mt-12 lg:mt-16">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <ProductReviews reviews={product.reviews} />
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  // This functionality is currently broken by making the client component
  // return products.map((product) => ({
  //   id: product.id,
  // }));
  return [];
}
