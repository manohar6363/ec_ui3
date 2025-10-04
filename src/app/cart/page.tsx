"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { fetchCart, placeOrder, removeCartItem, updateCartItem } from "@/lib/api";
import type { CartItem } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import Link from "next/link";
import { Loader2, Minus, Plus, Trash2 } from "lucide-react";

export default function CartPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  const loadCart = useCallback(async () => {
    try {
      const cartData = await fetchCart();
      setCartItems(cartData.items);
      setTotal(cartData.total);
    } catch (error) {
      toast({ title: "Error", description: "Could not load your cart.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.replace("/login");
      } else {
        loadCart();
      }
    }
  }, [user, authLoading, router, loadCart]);

  const handleUpdateQuantity = async (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return handleRemoveItem(itemId);
    try {
      await updateCartItem(itemId, newQuantity);
      loadCart();
    } catch (error) {
      toast({ title: "Error", description: "Could not update item quantity.", variant: "destructive" });
    }
  };
  
  const handleRemoveItem = async (itemId: number) => {
    try {
      await removeCartItem(itemId);
      toast({ title: "Item removed from cart" });
      loadCart();
    } catch (error) {
      toast({ title: "Error", description: "Could not remove item.", variant: "destructive" });
    }
  };
  
  const handlePlaceOrder = async () => {
    setIsPlacingOrder(true);
    try {
      await placeOrder();
      toast({ title: "Order Placed!", description: "Thank you for your purchase." });
      router.push('/orders');
    } catch (error) {
      toast({ title: "Order Failed", description: error instanceof Error ? error.message : "Could not place your order.", variant: "destructive" });
    } finally {
      setIsPlacingOrder(false);
    }
  };

  if (authLoading || isLoading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  if (cartItems.length === 0) {
    return (
        <div className="text-center py-20">
            <h1 className="text-3xl font-bold font-headline mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Button asChild><Link href="/">Start Shopping</Link></Button>
        </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-3xl font-headline">Your Shopping Cart</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead colSpan={2} className="w-[60%]">Product</TableHead>
              <TableHead>Price</TableHead>
              <TableHead className="w-[120px]">Quantity</TableHead>
              <TableHead>Total</TableHead>
              <TableHead className="text-right"> </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cartItems.map(item => (
              <TableRow key={item.id}>
                <TableCell className="w-[100px] p-2">
                  <Image src={item.product.image || `https://picsum.photos/seed/${item.product.id}/100/100`} alt={item.product.name} width={80} height={80} className="rounded-md border" />
                </TableCell>
                <TableCell className="font-medium">
                  <Link href={`/products/${item.product.id}`} className="hover:underline">{item.product.name}</Link>
                </TableCell>
                <TableCell>${item.product.price.toString()}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}>
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-6 text-center">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}>
                        <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
                <TableCell>${(item.product.price * item.quantity).toFixed(2)}</TableCell>
                <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="flex flex-col sm:flex-row justify-end items-center gap-6 p-6 bg-secondary/50">
        <div className="text-xl font-bold">
            Grand Total: <span className="text-primary-foreground bg-primary/90 px-2 py-1 rounded-md">${total.toFixed(2)}</span>
        </div>
        <Button size="lg" onClick={handlePlaceOrder} disabled={isPlacingOrder}>
          {isPlacingOrder && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Place Order
        </Button>
      </CardFooter>
    </Card>
  );
}
