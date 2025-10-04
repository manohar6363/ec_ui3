"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loader2, ShieldAlert } from "lucide-react";
import Link from 'next/link';
import { Button } from "@/components/ui/button";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user?.is_staff) {
      router.replace('/');
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return <div className="flex flex-col gap-4 justify-center items-center min-h-[60vh]"><Loader2 className="h-16 w-16 animate-spin" /><p className="text-muted-foreground">Verifying access...</p></div>;
  }
  
  if (!user?.is_staff) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <ShieldAlert className="w-16 h-16 text-destructive mb-4" />
            <h1 className="text-3xl font-bold">Access Denied</h1>
            <p className="text-muted-foreground mt-2">You do not have permission to view this page.</p>
            <Button asChild className="mt-6"><Link href="/">Go to Homepage</Link></Button>
        </div>
    );
  }

  return <div className="py-8">{children}</div>;
}
