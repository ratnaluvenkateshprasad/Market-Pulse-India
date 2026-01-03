import { motion } from "framer-motion";
import { TreeDeciduous, Users, Droplets, Wind } from "lucide-react";

export default function Impact() {
  const stats = [
    { icon: TreeDeciduous, val: "5,432", label: "Trees Planted" },
    { icon: Users, val: "1,200+", label: "Artisans Supported" },
    { icon: Droplets, val: "25k", label: "Liters Water Saved" },
    { icon: Wind, val: "10T", label: "CO2 Offset" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary py-24 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
             {/* Abstract pattern or image could go here */}
             <div className="w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="font-display font-bold text-5xl md:text-7xl mb-6"
          >
            Our Planet, Our Purpose
          </motion.h1>
          <p className="max-w-2xl mx-auto text-xl text-primary-foreground/80">
            We don't just sell products; we are building a regenerative future. 
            Here is the tangible impact of your conscious choices.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-card p-8 rounded-2xl shadow-xl text-center border border-border"
              >
                <div className="inline-flex p-3 rounded-full bg-secondary/20 text-primary mb-4">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="font-display font-bold text-4xl text-foreground mb-2">{stat.val}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display font-bold text-3xl md:text-4xl text-primary mb-8 text-center">How We Make a Difference</h2>
            <div className="space-y-12">
              {[
                {
                  title: "1% For The Planet",
                  desc: "We are proud members of 1% for the Planet. This means one percent of our annual sales go directly to vetted environmental nonprofits working to save our ecosystems."
                },
                {
                  title: "Plastic-Free Supply Chain",
                  desc: "From our warehouse to your doorstep, we use zero plastic. Our packaging is made from 100% recycled paper and compostable materials."
                },
                {
                  title: "Ethical Sourcing",
                  desc: "We personally visit our artisan partners to ensure fair wages, safe working conditions, and no child labor. We believe sustainability must be social, not just environmental."
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 items-start">
                   <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-xl">
                     {i + 1}
                   </div>
                   <div>
                     <h3 className="font-display font-bold text-xl mb-3">{item.title}</h3>
                     <p className="text-muted-foreground leading-relaxed text-lg">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
