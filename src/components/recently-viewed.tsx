"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/auth-context';
import { fetchRecentlyViewedProducts } from '@/lib/api';
import type { ProductView } from '@/lib/types';
import ProductCard from './product-card';
import { Skeleton } from './ui/skeleton';
import { Card, CardContent, CardHeader } from './ui/card';

function ProductListSkeleton() {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
                <Card key={i}>
                    <CardHeader className="p-0">
                        <Skeleton className="h-[200px] w-full" />
                    </CardHeader>
                    <CardContent className="p-4 space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <Skeleton className="h-6 w-1/4 mt-4" />
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

export default function RecentlyViewed() {
  const { user, isLoading: isAuthLoading } = useAuth();
  const [products, setProducts] = useState<ProductView[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const getProducts = async () => {
        setIsLoading(true);
        try {
          const data = await fetchRecentlyViewedProducts();
          setProducts(data);
        } catch (error) {
          console.error("Failed to fetch recently viewed products:", error);
        } finally {
          setIsLoading(false);
        }
      };
      getProducts();
    } else {
        setIsLoading(false);
    }
  }, [user]);

  if (isAuthLoading || !user || products.length === 0) {
    return null;
  }

  return (
    <section className="mt-12">
      <h2 className="text-3xl font-bold font-headline mb-6 text-center">Recently Viewed</h2>
      {isLoading ? (
        <ProductListSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((view) => (
            <ProductCard key={view.id} product={view.product} />
          ))}
        </div>
      )}
    </section>
  );
}
