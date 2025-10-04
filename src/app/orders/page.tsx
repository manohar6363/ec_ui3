"use client";

import { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { fetchOrders } from "@/lib/api";
import type { Order } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { format } from "date-fns";

export default function OrdersPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadOrders = useCallback(async () => {
    try {
      const data = await fetchOrders();
      setOrders(data);
    } catch (error) {
      toast({ title: "Error", description: "Could not load your orders.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        router.replace("/login");
      } else {
        loadOrders();
      }
    }
  }, [user, authLoading, router, loadOrders]);

  if (authLoading || isLoading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  if (orders.length === 0) {
    return (
        <div className="text-center py-20">
            <h1 className="text-3xl font-bold font-headline mb-4">You have no orders</h1>
            <p className="text-muted-foreground mb-6">All your future orders will appear here.</p>
            <Button asChild><Link href="/">Start Shopping</Link></Button>
        </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-3xl font-headline">Your Orders</CardTitle>
        <CardDescription>A list of all your past orders.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
            {orders.map(order => (
                <AccordionItem value={`order-${order.id}`} key={order.id}>
                    <AccordionTrigger>
                        <div className="flex flex-col sm:flex-row justify-between w-full pr-4 text-left sm:text-right sm:items-center gap-2 sm:gap-4">
                            <span className="font-semibold">Order #{order.id}</span>
                            <span className="text-sm text-muted-foreground">{format(new Date(order.created_at), "MMMM d, yyyy")}</span>
                            <span className="font-bold text-lg">${parseFloat(order.total_price.toString()).toFixed(2)}</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent>
                        <ul className="space-y-2 p-4 bg-secondary/30 rounded-md border">
                            {order.items.map((item, index) => (
                                <li key={index} className="flex justify-between text-sm">
                                    <span>{item.product_name} (x{item.quantity})</span>
                                    <span>${parseFloat(item.price).toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
