import { fetchTrendingProducts, fetchCategories, fetchProductsByCategory } from '@/lib/api';
import type { Category } from '@/lib/types';
import ProductCard from '@/components/product-card';
import RecentlyViewed from '@/components/recently-viewed';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

async function TrendingProducts() {
  try {
    const trendingProducts = await fetchTrendingProducts();
    if (!trendingProducts || trendingProducts.length === 0) return null;

    return (
      <section className="mb-12">
        <h2 className="text-3xl font-bold font-headline mb-6 text-center">Trending Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    );
  } catch (error) {
    console.error('Failed to fetch trending products:', error);
    return <p className="text-center text-destructive">Could not load trending products.</p>;
  }
}

async function CategorySection({ category }: { category: Category }) {
  try {
    const products = await fetchProductsByCategory(category.slug);
    if (!products || products.length === 0) return null;

    return (
      <section className="mb-12" id={`category-${category.slug}`}>
        <h2 className="text-3xl font-bold font-headline mb-6">{category.name}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    );
  } catch (error) {
    console.error(`Failed to fetch products for ${category.name}:`, error);
    return <p className="text-destructive">Could not load products for {category.name}.</p>;
  }
}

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

export default async function Home() {
  let categories: Category[] = [];
  let error = null;
  let trendingProductsExist = true;

  try {
    categories = await fetchCategories();
    // A simple check to see if any products exist at all, using trending as a proxy
    const trending = await fetchTrendingProducts();
    if(trending.length === 0 && categories.length === 0) {
      trendingProductsExist = false;
    }
  } catch (e) {
    error = e;
    console.error('Failed to fetch initial page data:', e);
  }

  const hasContent = trendingProductsExist || categories.length > 0;

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-destructive text-lg">Could not connect to the store. Please try again later.</p>
      </div>
    )
  }

  return (
    <div>
      {hasContent ? (
        <>
          <Suspense fallback={<div className="mb-12"><h2 className="text-3xl font-bold font-headline mb-6 text-center">Trending Products</h2><ProductListSkeleton/></div>}>
            <TrendingProducts />
          </Suspense>

          {categories.map((category) => (
            <Suspense key={category.id} fallback={<div className="mb-12"><h2 className="text-3xl font-bold font-headline mb-6">{category.name}</h2><ProductListSkeleton/></div>}>
              <CategorySection category={category} />
            </Suspense>
          ))}
          
          <RecentlyViewed />
        </>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">Store is empty. Please check back later.</p>
        </div>
      )}
    </div>
  );
}
