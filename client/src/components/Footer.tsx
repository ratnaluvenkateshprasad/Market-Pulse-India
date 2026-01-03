import { Link } from "wouter";
import { Leaf, Twitter, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-auto">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-white/10 p-2 rounded-full">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                GreenAmazon
              </span>
            </Link>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Your destination for conscious living. Every purchase supports sustainable makers and helps our planet heal.
            </p>
          </div>
          
          <div>
            <h3 className="font-display font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><Link href="/shop" className="text-primary-foreground/80 hover:text-white transition-colors">All Products</Link></li>
              <li><Link href="/shop" className="text-primary-foreground/80 hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link href="/shop" className="text-primary-foreground/80 hover:text-white transition-colors">Best Sellers</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link href="/impact" className="text-primary-foreground/80 hover:text-white transition-colors">Our Impact</Link></li>
              <li><Link href="/about" className="text-primary-foreground/80 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-primary-foreground/80 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4">Join the Movement</h3>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Subscribe for eco-tips and exclusive offers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors"><Facebook className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/60">
          <p>© 2024 GreenAmazon. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
