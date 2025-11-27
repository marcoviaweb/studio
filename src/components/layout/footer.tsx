import Link from 'next/link';
import { Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-muted text-muted-foreground">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary">
              <Cpu className="h-7 w-7" />
              MegaSystem
            </Link>
            <p className="text-sm">
              Your one-stop shop for high-performance PC components.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link href="/products" className="hover:text-primary transition-colors">All Products</Link></li>
              <li><Link href="/build" className="hover:text-primary transition-colors">PC Builder</Link></li>
              <li><Link href="/products?category=GPU" className="hover:text-primary transition-colors">Graphics Cards</Link></li>
              <li><Link href="/products?category=CPU" className="hover:text-primary transition-colors">Processors</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Support</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-4">Account</h3>
            <ul className="space-y-2">
              <li><Link href="/account/orders" className="hover:text-primary transition-colors">My Orders</Link></li>
              <li><Link href="/account/profile" className="hover:text-primary transition-colors">My Profile</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} MegaSystem. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
