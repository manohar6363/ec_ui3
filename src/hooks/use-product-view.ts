"use client";

import { useEffect, useRef } from 'react';
import { trackProductView } from '@/lib/api';
import { useAuth } from '@/context/auth-context';

export function useProductView(productId: number) {
  const { user } = useAuth();
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (user) {
      startTimeRef.current = Date.now();
    }

    return () => {
      if (user && startTimeRef.current) {
        const endTime = Date.now();
        const durationSeconds = Math.round((endTime - startTimeRef.current) / 1000);
        
        if (durationSeconds > 1) { // Only track if they stayed for more than a second
          trackProductView(productId, durationSeconds).catch(err => {
            console.error("Failed to track product view:", err);
          });
        }
      }
    };
  }, [productId, user]);
}
