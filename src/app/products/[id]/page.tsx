'use client';

import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Star, CheckCircle, XCircle } from 'lucide-react';
import { ProductGallery } from '@/components/products/product-gallery';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import type { Review } from '@/lib/types';
import { useCart } from '@/context/cart-context';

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
  const { addToCart } = useCart();
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }
  
  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  const stockStatus = product.stock > 0 ? "In Stock" : "Out of Stock";

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <ProductGallery product={product} />
        </div>
        <div className="space-y-6">
          <div>
            <Badge variant="outline">{product.category}</Badge>
            <h1 className="text-3xl lg:text-4xl font-bold mt-2">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`h-5 w-5 ${i < Math.round(product.avgRating) ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`} />
                    ))}
                </div>
                <span className="text-muted-foreground text-sm">({product.reviews.length} reviews)</span>
            </div>
          </div>
          
          <p className="text-muted-foreground text-lg">{product.description}</p>
          
          <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-primary">${product.price.toFixed(2)}</span>
          </div>

          <div className={`flex items-center gap-2 font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-destructive'}`}>
            {product.stock > 0 ? <CheckCircle className="w-5 h-5"/> : <XCircle className="w-5 h-5"/>}
            <span>{stockStatus}</span>
          </div>

          <Button size="lg" className="w-full text-base" disabled={product.stock === 0} onClick={handleAddToCart}>
            <ShoppingCart className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>

          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-2">Specifications</h3>
            <Card>
                <CardContent className="p-0">
                    <Table>
                        <TableBody>
                            {Object.entries(product.specifications).map(([key, value]) => (
                                <TableRow key={key}>
                                    <TableCell className="font-medium">{key}</TableCell>
                                    <TableCell>{value}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <div className="mt-12 lg:mt-16">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <ProductReviews reviews={product.reviews} />
      </div>
    </div>
  );
}

// This function is still needed for Next.js to know which dynamic routes to pre-render at build time.
// Since we are using client-side logic for cart, it doesn't need to be converted to a client component.
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}
