'use client';

import { useState, useTransition, useCallback, useRef, useEffect } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { enhanceProductSearchWithAISuggestions, type SearchSuggestionOutput } from '@/ai/flows/enhance-product-search-with-ai-suggestions';
import Link from 'next/link';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestionOutput | null>(null);
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const fetchSuggestions = (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setSuggestions(null);
      setIsOpen(false);
      return;
    }
    startTransition(async () => {
      const result = await enhanceProductSearchWithAISuggestions({ query: searchQuery });
      setSuggestions(result);
      setIsOpen(result && result.suggestedProducts.length > 0);
    });
  };

  const debouncedFetch = useCallback((searchQuery: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      fetchSuggestions(searchQuery);
    }, 300);
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);
    if (newQuery.trim() === '') {
        setIsOpen(false);
        setSuggestions(null);
    } else {
        debouncedFetch(newQuery);
    }
  };
  
  const handleSuggestionClick = () => {
    setIsOpen(false);
    setQuery('');
    setSuggestions(null);
  }

  return (
    <div className="relative w-full max-w-lg">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <form className="relative" onSubmit={(e) => e.preventDefault()}>
            <Input
              type="search"
              placeholder="Search products..."
              className="pl-10 text-base rounded-full"
              value={query}
              onChange={handleInputChange}
              onFocus={() => query.length > 1 && suggestions && suggestions.suggestedProducts.length > 0 && setIsOpen(true)}
              aria-label="Search products"
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              {isPending ? (
                <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
              ) : (
                <Search className="h-5 w-5 text-muted-foreground" />
              )}
            </div>
          </form>
        </PopoverTrigger>
        <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-2" align="start">
          {suggestions && suggestions.suggestedProducts.length > 0 ? (
            <div className="space-y-2">
              {suggestions.correctedQuery && query.toLowerCase() !== suggestions.correctedQuery.toLowerCase() && (
                 <p className="px-2 py-1.5 text-sm text-muted-foreground">
                    Did you mean: <Link href={`/products?q=${encodeURIComponent(suggestions.correctedQuery)}`} onClick={handleSuggestionClick} className="font-semibold text-primary hover:underline">{suggestions.correctedQuery}</Link>?
                </p>
              )}
              <h4 className="px-2 pt-1.5 text-sm font-semibold text-foreground">Suggestions</h4>
              <ul className="space-y-1">
                {suggestions.suggestedProducts.map((productName) => (
                  <li key={productName}>
                    <Link href={`/products?q=${encodeURIComponent(productName)}`} onClick={handleSuggestionClick} className="block rounded-md px-2 py-1.5 text-sm hover:bg-accent transition-colors">
                      {productName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
             <div className="p-4 text-center text-sm text-muted-foreground">
                <p>No suggestions found.</p>
                <p className="mt-1">Try a different search term or check spelling.</p>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </div>
  );
}
