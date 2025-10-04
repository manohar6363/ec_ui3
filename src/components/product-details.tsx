"use client";

import type { Product } from "@/lib/types";
import Image from "next/image";
import AddToCartButton from "./add-to-cart-button";
import { useProductView } from "@/hooks/use-product-view";

export default function ProductDetails({ product }: { product: Product }) {
  useProductView(product.id);
  
  return (
    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
      <div className="aspect-square relative bg-card p-4 rounded-lg shadow-sm border">
        <Image
          src={product.image || `https://picsum.photos/seed/${product.id}/600/600`}
          alt={product.name}
          fill
          className="object-contain rounded-md"
          data-ai-hint="product image"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="space-y-6">
        <h1 className="text-4xl font-bold font-headline">{product.name}</h1>
        <p className="text-3xl font-semibold">${product.price.toString()}</p>
        <div className="text-muted-foreground space-y-4 prose max-w-none">
          <p>{product.description}</p>
        </div>
        <div className="pt-4">
          <AddToCartButton productId={product.id} />
        </div>
      </div>
    </div>
  );
}
