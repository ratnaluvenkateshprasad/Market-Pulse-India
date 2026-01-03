import { useProducts } from "@/hooks/use-products";
import { ProductCard } from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = ["All", "Home", "Beauty", "Fashion", "Food", "Zero Waste"];

export default function Shop() {
  const { data: products, isLoading } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = products?.filter(
    (p) => selectedCategory === "All" || p.category === selectedCategory
  );

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="font-display font-bold text-4xl text-primary mb-2">Shop Sustainable</h1>
            <p className="text-muted-foreground">Curated eco-friendly essentials for everyday life.</p>
          </div>
          
          <div className="flex items-center gap-2">
             {/* Simple category filter tabs */}
             <div className="hidden md:flex bg-muted/50 p-1 rounded-full">
               {categories.map(cat => (
                 <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-medium transition-all",
                      selectedCategory === cat 
                        ? "bg-white text-primary shadow-sm" 
                        : "text-muted-foreground hover:text-primary"
                    )}
                 >
                   {cat}
                 </button>
               ))}
             </div>
             
             {/* Mobile Filter Button (placeholder for now) */}
             <Button variant="outline" className="md:hidden">
                <Filter className="w-4 h-4 mr-2" /> Filter
             </Button>
          </div>
        </div>

        {/* Mobile Categories Scroll */}
        <div className="md:hidden flex overflow-x-auto pb-4 mb-6 gap-2 no-scrollbar">
           {categories.map(cat => (
             <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap border transition-all",
                  selectedCategory === cat 
                    ? "bg-primary text-white border-primary" 
                    : "bg-white text-muted-foreground border-border"
                )}
             >
               {cat}
             </button>
           ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {isLoading ? (
            Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-[300px] w-full rounded-2xl" />
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/3" />
              </div>
            ))
          ) : filteredProducts && filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <div className="inline-flex justify-center items-center w-20 h-20 bg-muted rounded-full mb-4">
                <SlidersHorizontal className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">No products found</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                We couldn't find any products in this category. Try switching categories or check back later.
              </p>
              <Button 
                variant="link" 
                onClick={() => setSelectedCategory("All")}
                className="mt-4 text-accent"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
