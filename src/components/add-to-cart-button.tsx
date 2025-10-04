"use client";

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/context/auth-context';
import { useRouter } from 'next/navigation';
import { Button } from './ui/button';
import { ShoppingCart, Loader2, Check } from 'lucide-react';
import { addToCart } from '@/lib/api';

export default function AddToCartButton({ productId }: { productId: number }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const router = useRouter();

  const handleAddToCart = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast({
        title: 'Please log in',
        description: 'You need to be logged in to add items to your cart.',
        variant: 'destructive',
      });
      router.push('/login');
      return;
    }

    setIsLoading(true);
    try {
      await addToCart(productId, 1);
      setIsAdded(true);
      toast({
        title: 'Success!',
        description: 'Item added to your cart.',
      });
      setTimeout(() => setIsAdded(false), 2000);
    } catch (error) {
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Could not add item to cart.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button onClick={handleAddToCart} disabled={isLoading || isAdded} size="icon" aria-label="Add to cart">
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isAdded ? (
        <Check className="h-4 w-4" />
      ) : (
        <ShoppingCart className="h-4 w-4" />
      )}
    </Button>
  );
}
