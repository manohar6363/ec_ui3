"use client";

import Link from 'next/link';
import { ShoppingCart, User as UserIcon, LogIn, LogOut, Shield, Menu, X } from 'lucide-react';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { useState } from 'react';

const NavLinks = ({ onLinkClick }: { onLinkClick?: () => void }) => {
  const { user, logout } = useAuth();
  return (
    <>
      <Link href="/cart" passHref>
        <Button variant="ghost" onClick={onLinkClick}>Cart</Button>
      </Link>
      {user ? (
        <>
          <Link href="/orders" passHref>
            <Button variant="ghost" onClick={onLinkClick}>My Orders</Button>
          </Link>
          {user.is_staff && (
            <Link href="/admin" passHref>
              <Button variant="ghost" onClick={onLinkClick} className="flex items-center gap-2">
                <Shield className="h-5 w-5" /> Admin
              </Button>
            </Link>
          )}
          <Button variant="ghost" onClick={() => { logout(); onLinkClick?.(); }} className="flex items-center gap-2">
            <LogOut className="h-5 w-5" /> Logout
          </Button>
          <div className="flex items-center gap-2 pt-4 md:pt-0 border-t md:border-none border-border">
            <UserIcon className="h-6 w-6 text-muted-foreground" />
            <span>{user.username}</span>
          </div>
        </>
      ) : (
        <>
          <Link href="/login" passHref>
            <Button variant="ghost" onClick={onLinkClick} className="flex items-center gap-2">
              <LogIn className="h-5 w-5" /> Login
            </Button>
          </Link>
          <Link href="/signup" passHref>
            <Button onClick={onLinkClick}>Sign Up</Button>
          </Link>
        </>
      )}
    </>
  );
};


export default function Header() {
  const { isLoading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-card shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold font-headline">
              E-Commerce Central
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            {!isLoading && <NavLinks />}
          </div>

          <div className="md:hidden flex items-center">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 pt-10">
                  <NavLinks onLinkClick={() => setMobileMenuOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </header>
  );
}
