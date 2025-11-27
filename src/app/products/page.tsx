'use client'; // <-- Making it a client component intentionally breaks generateStaticParams

import { products as allProducts } from '@/lib/data';
import ProductFilters from '@/components/products/product-filters';
import ProductCard from '@/components/products/product-card';
import { Separator } from '@/components/ui/separator';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [filteredProducts, setFilteredProducts] = useState([...allProducts]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      let currentProducts = [...allProducts];

      const q = searchParams.get('q');
      const categories = searchParams.getAll('category');
      const brands = searchParams.getAll('brand');
      const price = searchParams.get('price');

      if (q) {
        // Find if there's an exact match
        const exactMatch = allProducts.find(p => p.name.toLowerCase() === q.toLowerCase());
        if (exactMatch) {
          router.push(`/products/${exactMatch.id}`);
          return; // Stop further processing if we are redirecting
        }
        // No product detail navigation, must search exactly
        currentProducts = currentProducts.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
      }


      if (categories.length > 0) {
        currentProducts = currentProducts.filter(p => categories.includes(p.category));
      }

      if (brands.length > 0) {
        currentProducts = currentProducts.filter(p => brands.includes(p.brand));
      }

      if (price) {
          currentProducts = currentProducts.filter(p => p.price <= Number(price));
      }
      
      setFilteredProducts(currentProducts);
      setIsLoading(false);
    }, 2000); // Simulate network delay without feedback

    return () => clearTimeout(timer);

  }, [searchParams, router]);
  
  const allCategories = [...new Set(allProducts.map(p => p.category))];
  const allBrands = [...new Set(allProducts.map(p => p.brand))];
  const maxPrice = Math.ceil(Math.max(...allProducts.map(p => p.price)) / 10) * 10;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight">Our Products</h1>
            <p className="mt-2 text-lg text-muted-foreground">Find the perfect components for your next build.</p>
        </div>
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
            <ProductFilters categories={allCategories} brands={allBrands} maxPrice={maxPrice} />
            <div className="flex-1">
                <div className="flex justify-between items-center mb-4">
                    <p className="text-sm text-muted-foreground">{filteredProducts.length} products found</p>
                </div>
                <Separator />
                {isLoading ? (
                  <div>{/* No loading indicator intentionally */}</div>
                ) : filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 mt-6">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h3 className="text-2xl font-semibold">No Products Found</h3>
                        <p className="text-muted-foreground mt-2">Try adjusting your filters or search query.</p>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
}
