import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import AddToCartButton from './add-to-cart-button';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="group flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 border-b">
        <Link href={`/products/${product.id}`} className="block aspect-square relative w-full">
            <Image
              src={product.image || `https://picsum.photos/seed/${product.id}/400/400`}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="product image"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
        </Link>
      </CardHeader>
      <div className="p-4 flex flex-col flex-grow">
          <CardTitle className="text-lg font-semibold mb-2 leading-tight">
            <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors">
                {product.name}
            </Link>
          </CardTitle>
          <p className="text-muted-foreground text-sm line-clamp-2 flex-grow">{product.description}</p>
      </div>
      <CardFooter className="p-4 flex justify-between items-center mt-auto bg-secondary/30">
        <p className="text-xl font-bold">${product.price.toString()}</p>
        <AddToCartButton productId={product.id} />
      </CardFooter>
    </Card>
  );
}
