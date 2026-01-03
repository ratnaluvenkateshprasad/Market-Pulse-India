import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Leaf, Recycle, Heart, Globe, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { useProducts } from "@/hooks/use-products";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: products, isLoading } = useProducts();
  const featuredProducts = products?.filter(p => p.isFeatured).slice(0, 4) || [];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-[#F2F0E9]">
        <div className="absolute inset-0 z-0">
          {/* Unsplash image: Lush green forest, calm nature */}
          <img 
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2560&auto=format&fit=crop"
            alt="Nature background"
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider uppercase bg-accent text-white rounded-full">
              Sustainability First
            </span>
            <h1 className="font-display font-bold text-5xl sm:text-7xl leading-tight mb-6">
              Conscious Living, <br />
              <span className="text-secondary">Delivered.</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-lg leading-relaxed">
              Discover a curated marketplace of eco-friendly, ethical, and sustainable products. 
              Make an impact with every purchase.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-white rounded-full px-8 h-14 text-lg">
                  Shop Sustainable
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/impact">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/30 backdrop-blur-sm rounded-full px-8 h-14 text-lg">
                  Our Impact
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Leaf, title: "Plastic Free", desc: "100% biodegradable packaging on all orders." },
              { icon: Award, title: "Organic Certified", desc: "Sourced from verified organic farms." },
              { icon: Heart, title: "Fair Trade", desc: "Supporting artisans with fair wages." },
              { icon: Globe, title: "Carbon Neutral", desc: "We offset shipping emissions 2x." },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-card p-6 rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow text-center md:text-left"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-4">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-secondary/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-accent font-semibold tracking-wider uppercase text-sm">Curated For You</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl mt-2 text-primary">Featured Collections</h2>
            </div>
            <Link href="/shop">
              <Button variant="ghost" className="text-primary hover:text-primary/80 hidden sm:flex">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-[300px] w-full rounded-2xl" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              ))
            ) : featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                <p>No featured products available at the moment.</p>
                <p className="text-sm mt-2">Check back soon for new arrivals!</p>
              </div>
            )}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Link href="/shop">
              <Button variant="outline" className="w-full">
                View All <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 bg-primary text-primary-foreground overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Recycle className="w-full h-full" />
        </div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display font-bold text-4xl sm:text-6xl mb-6">5,432</h2>
            <p className="text-xl sm:text-2xl font-medium mb-8 text-secondary">Trees Planted Since 2024</p>
            <p className="max-w-2xl mx-auto text-primary-foreground/80 mb-10 text-lg">
              We pledge 1% of every sale to reforestation projects across India. 
              Together, we are restoring biodiversity and fighting climate change.
            </p>
            <Link href="/impact">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full">
                See Our Full Impact
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
