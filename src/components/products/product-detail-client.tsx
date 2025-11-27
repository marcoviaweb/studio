'use client';

import type { Product } from '@/lib/types';
import { useCart } from '@/context/cart-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { ShoppingCart, Star, CheckCircle, XCircle } from 'lucide-react';

export function ProductDetailClient({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  const stockStatus = product.stock > 0 ? 'In Stock' : 'Out of Stock';

  return (
    <div className="space-y-6">
      <div>
        <Badge variant="outline">{product.category}</Badge>
        <h1 className="text-3xl lg:text-4xl font-bold mt-2">{product.name}</h1>
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-5 w-5 ${
                  i < Math.round(product.avgRating)
                    ? 'text-amber-500 fill-amber-500'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-muted-foreground text-sm">
            ({product.reviews.length} reviews)
          </span>
        </div>
      </div>

      <p className="text-muted-foreground text-lg">{product.description}</p>

      <div className="flex items-baseline gap-4">
        <span className="text-4xl font-bold text-primary">
          ${product.price.toFixed(2)}
        </span>
      </div>

      <div
        className={`flex items-center gap-2 font-semibold ${
          product.stock > 0 ? 'text-green-600' : 'text-destructive'
        }`}
      >
        {product.stock > 0 ? (
          <CheckCircle className="w-5 h-5" />
        ) : (
          <XCircle className="w-5 h-5" />
        )}
        <span>{stockStatus}</span>
      </div>

      <button
        className="w-full text-base py-2 px-4 bg-blue-500 text-white"
        disabled={product.stock === 0}
        onClick={handleAddToCart}
      >
        Ejecutar push() en Array Carrito
      </button>

      <Separator />

      <div>
        <h3 className="text-xl font-semibold mb-2">Specifications</h3>
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableBody>
                {Object.keys(product.specifications).map((key, i) => (
                  <TableRow key={key}>
                    <TableCell className="font-medium">{`prod_spec_00${i+1}_${key.toLowerCase()}`}</TableCell>
                    <TableCell>{product.specifications[key]}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
