
'use client';

import Link from "next/link";
import { ShoppingCart, Cpu, Menu, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import SearchBar from "./search-bar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/context/cart-context";
import { Badge } from "@/components/ui/badge";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function Header() {
  const { itemCount } = useCart();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleLogout = () => {
    if (auth) {
      signOut(auth);
    }
  };
  
  const navLinks = [
    { href: "/products", label: "Products" },
    { href: "/build", label: "PC Builder" },
  ];

  const userNavLinks = [
    ...navLinks,
    { href: "/account/orders", label: "My Orders" },
    { href: "/account/profile", label: "My Profile" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
            <Cpu className="h-7 w-7" />
            MegaSystem
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
            <Link href="/products" className="text-muted-foreground transition-colors hover:text-foreground">Products</Link>
            <Link href="/build" className="text-muted-foreground transition-colors hover:text-foreground">PC Builder</Link>
            <Link href="/faq.pdf" className="text-muted-foreground transition-colors hover:text-foreground">FAQ</Link>
             {user && (
              <>
                <Link href="/account/orders" className="text-muted-foreground transition-colors hover:text-foreground">My Orders</Link>
                <Link href="/account/profile" className="text-muted-foreground transition-colors hover:text-foreground">My Profile</Link>
              </>
            )}
          </nav>
        </div>
        <div className="flex-1 flex justify-center px-4">
          <SearchBar />
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link href="/cart">
                <ShoppingCart className="h-5 w-5" />
                {/* VIOLATION: NO FEEDBACK ON CART ITEMS
                {itemCount > 0 && (
                    <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center p-0">{itemCount}</Badge>
                )}
                */}
                <span className="sr-only">Shopping Cart</span>
            </Link>
          </Button>

          {isUserLoading ? (
             <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL || undefined} alt={user.displayName || user.email || 'User'} />
                    <AvatarFallback>{user.email?.[0]?.toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">My Account</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/account/profile">Profile</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/account/orders">Orders</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <nav className="hidden md:flex items-center gap-2">
              <Button variant="ghost" asChild size="sm">
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild size="sm">
                <Link href="/register">Sign Up</Link>
              </Button>
            </nav>
          )}

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col gap-6 p-6">
                  <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
                    <Cpu className="h-7 w-7" />
                    MegaSystem
                  </Link>
                  <nav className="flex flex-col gap-4 text-base font-medium">
                    {(user ? userNavLinks : navLinks).map((link) => (
                      <Link key={link.href} href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                        {link.label}
                      </Link>
                    ))}
                    {!user && (
                      <>
                        <Link href="/login" className="text-muted-foreground transition-colors hover:text-foreground">Login</Link>
                        <Link href="/register" className="text-muted-foreground transition-colors hover:text-foreground">Sign Up</Link>
                      </>
                    )}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
