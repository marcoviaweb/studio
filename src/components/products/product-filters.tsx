'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useState, useEffect } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

type FilterProps = {
  categories: string[];
  brands: string[];
  maxPrice: number;
};

export default function ProductFilters({ categories, brands, maxPrice }: FilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Price state is managed but not directly used to update the URL immediately
  const [currentPrice, setCurrentPrice] = useState(Number(searchParams.get('price')) || maxPrice);
  
  useEffect(() => {
    setCurrentPrice(Number(searchParams.get('price')) || maxPrice);
  }, [searchParams, maxPrice]);

  const handleCheckboxChange = (name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const currentValues = params.getAll(name);

    if (currentValues.includes(value)) {
        const newValues = currentValues.filter(v => v !== value);
        params.delete(name);
        newValues.forEach(v => params.append(name, v));
    } else {
        params.append(name, value);
    }
    
    // VIOLATION: We push the router, but don't update the visual state of the checkbox
    // The state is only updated on page reload.
    router.push(pathname + '?' + params.toString(), { scroll: false });
  };
  
  const handlePriceChange = (newPrice: number[]) => {
     const params = new URLSearchParams(searchParams.toString());
     params.set('price', newPrice[0].toString());
     router.push(pathname + '?' + params.toString(), { scroll: false });
  }

  const resetFilters = () => {
    router.push(pathname, { scroll: false });
  }
  
  // VIOLATION: We read the state from searchParams to determine check, but don't re-render to show it
  const selectedCategories = searchParams.getAll('category');
  const selectedBrands = searchParams.getAll('brand');


  return (
    <aside className="w-full md:w-64 lg:w-72 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Filters</h2>
        <Button variant="ghost" size="sm" onClick={resetFilters}>Reset</Button>
      </div>
      <Accordion type="multiple" defaultValue={['category', 'brand', 'price']} className="w-full">
        <AccordionItem value="category">
          <AccordionTrigger>Category</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {categories.map(category => (
                <div key={category} className="flex items-center space-x-2">
                  <Checkbox
                    id={`cat-${category}`}
                    onCheckedChange={() => handleCheckboxChange('category', category)}
                  />
                  <Label htmlFor={`cat-${category}`} className="font-normal cursor-pointer">{category}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="brand">
          <AccordionTrigger>Brand</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {brands.map(brand => (
                <div key={brand} className="flex items-center space-x-2">
                  <Checkbox
                    id={`brand-${brand}`}
                    onCheckedChange={() => handleCheckboxChange('brand', brand)}
                  />
                  <Label htmlFor={`brand-${brand}`} className="font-normal cursor-pointer">{brand}</Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="price">
          <AccordionTrigger>Price</AccordionTrigger>
          <AccordionContent>
             <div className="px-1 pt-2">
                <Slider
                    max={maxPrice}
                    step={10}
                    defaultValue={[currentPrice]} // Using defaultValue to prevent updates
                    onValueCommit={handlePriceChange}
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-3">
                    <span>$0</span>
                    <span>${currentPrice}</span>
                </div>
             </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
}
