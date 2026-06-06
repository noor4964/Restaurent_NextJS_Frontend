"use client";

import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteData } from "@/data";
import { ChefHat, Leaf, Star } from "@/components/icons/Icons";

const iconMap = {
  ChefHat: <ChefHat className="w-8 h-8" />,
  Leaf: <Leaf className="w-8 h-8" />,
  Star: <Star className="w-8 h-8" />
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-[var(--color-charcoal)] text-[var(--color-cream)]">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="The Lumina Standard" 
          subtitle="Why Choose Us"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20">
          {siteData.whyChooseUs.map((item, index) => (
            <AnimateOnScroll 
              key={item.id} 
              delay={index * 0.2}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto bg-[var(--color-terracotta)] rounded-full flex items-center justify-center mb-6 text-white shadow-lg">
                {iconMap[item.icon]}
              </div>
              <h3 className="font-heading text-2xl font-bold mb-4 text-[var(--color-gold)]">
                {item.title}
              </h3>
              <p className="text-[var(--color-cream-dark)] leading-relaxed">
                {item.description}
              </p>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
