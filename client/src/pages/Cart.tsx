import { useCart, useRemoveFromCart } from "@/hooks/use-cart";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Cart() {
  const { data: cartItems, isLoading } = useCart();
  const { mutate: removeFromCart, isPending: isRemoving } = useRemoveFromCart();

  const subtotal = cartItems?.reduce((acc, item) => acc + (item.product.price * item.quantity), 0) || 0;
  const shipping = 50; // Flat rate for MVP
  const total = subtotal + shipping;

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h1 className="font-display font-bold text-3xl mb-8">Your Cart</h1>
        <div className="space-y-4">
          <Skeleton className="h-24 w-full rounded-xl" />
          <Skeleton className="h-24 w-full rounded-xl" />
          <Skeleton className="h-24 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-muted-foreground" />
        </div>
        <h2 className="font-display font-bold text-2xl text-primary mb-2">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8 text-center max-w-sm">
          Looks like you haven't made your sustainable choices yet.
        </p>
        <Link href="/shop">
          <Button size="lg" className="rounded-full">
            Start Shopping <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-display font-bold text-3xl md:text-4xl text-primary mb-8">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-6">
            {cartItems.map((item) => (
              <div 
                key={item.id} 
                className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                  <img 
                    src={item.product.imageUrl} 
                    alt={item.product.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-lg text-foreground mb-1">
                    <Link href={`/product/${item.product.id}`} className="hover:text-primary transition-colors">
                      {item.product.name}
                    </Link>
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    Category: {item.product.category}
                  </p>
                  <p className="font-semibold text-primary">₹{item.product.price.toLocaleString()}</p>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-sm font-medium">
                    Qty: {item.quantity}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.id)}
                    disabled={isRemoving}
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    {isRemoving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Card */}
          <div className="lg:col-span-4">
            <div className="bg-white p-8 rounded-2xl border border-border shadow-lg sticky top-24">
              <h2 className="font-display font-bold text-xl mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping Estimate</span>
                  <span>₹{shipping.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax Estimate</span>
                  <span>₹0</span>
                </div>
                <div className="h-px bg-border my-4" />
                <div className="flex justify-between text-lg font-bold text-primary">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <Button className="w-full h-12 text-lg rounded-xl bg-primary hover:bg-primary/90">
                Proceed to Checkout
              </Button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <ShieldCheck className="w-4 h-4 text-green-600" />
                <span>Secure Checkout with Stripe</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
