import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Box, Layers } from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/admin/products" className="block">
            <Card className="hover:bg-secondary/50 transition-colors h-full">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Manage Products</CardTitle>
                    <Box className="w-4 h-4 text-muted-foreground"/>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">Products</div>
                    <p className="text-xs text-muted-foreground">
                        Add, edit, or delete products in your store.
                    </p>
                </CardContent>
            </Card>
        </Link>
        <Link href="/admin/categories" className="block">
            <Card className="hover:bg-secondary/50 transition-colors h-full">
                 <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Manage Categories</CardTitle>
                    <Layers className="w-4 h-4 text-muted-foreground"/>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">Categories</div>
                    <p className="text-xs text-muted-foreground">
                        Organize your products into categories.
                    </p>
                </CardContent>
            </Card>
        </Link>
      </div>
    </div>
  );
}
