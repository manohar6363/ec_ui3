import { fetchProductById } from "@/lib/api";
import ProductDetails from "@/components/product-details";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Product } from "@/lib/types";

function ProductDetailsSkeleton() {
    return (
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <div className="space-y-6">
                <Skeleton className="h-8 w-3/4" />
                <Skeleton className="h-6 w-1/4" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </div>
                <Skeleton className="h-12 w-40" />
            </div>
        </div>
    );
}

async function ProductLoader({productId}: {productId: string}) {
    try {
        const product: Product = await fetchProductById(productId);
        if (!product) {
            notFound();
        }
        return <ProductDetails product={product} />;
    } catch (error) {
        console.error("Failed to fetch product:", error);
        notFound();
    }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
    return (
        <Suspense fallback={<ProductDetailsSkeleton />}>
            <ProductLoader productId={params.id} />
        </Suspense>
    );
}
