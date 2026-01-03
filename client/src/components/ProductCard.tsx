import { Link } from "wouter";
import { type Product } from "@shared/schema";
import { motion } from "framer-motion";
import { useAddToCart } from "@/hooks/use-cart";
import { ShoppingBag, Leaf, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { mutate: addToCart, isPending } = useAddToCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ productId: product.id, quantity: 1 });
  };

  return (
    <Link href={`/product/${product.id}`} className="block h-full">
      <motion.div 
        whileHover={{ y: -5 }}
        className="group relative h-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
      >
        {/* Badge */}
        {product.sustainabilityBadge && (
          <div className="absolute top-3 left-3 z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-white/90 text-primary backdrop-blur-sm shadow-sm border border-primary/10">
              <Leaf className="w-3 h-3" />
              {product.sustainabilityBadge}
            </span>
          </div>
        )}

        {/* Image */}
        <div className="aspect-[4/5] w-full overflow-hidden bg-muted relative">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          {/* Quick Add Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Button 
              onClick={handleAddToCart}
              disabled={isPending}
              className="w-full bg-white/95 text-primary hover:bg-primary hover:text-white backdrop-blur-md shadow-lg"
            >
              {isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Add to Cart
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Details */}
        <div className="p-5 flex flex-col flex-grow">
          <div className="mb-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {product.category}
            </p>
          </div>
          <h3 className="font-display font-semibold text-lg text-foreground mb-1 line-clamp-1">
            {product.name}
          </h3>
          <div className="mt-auto pt-2 flex items-center justify-between">
            <span className="font-bold text-lg text-primary">
              ₹{product.price.toLocaleString()}
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
