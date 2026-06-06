"use client";

import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import { siteData } from "@/data";

export default function FeaturedDishes() {
  return (
    <section id="menu" className="py-24 bg-[var(--color-cream)]">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Signature Dishes" 
          subtitle="Culinary Excellence"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {siteData.featuredDishes.map((dish, index) => (
            <AnimateOnScroll 
              key={dish.id} 
              delay={index * 0.1}
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-[var(--color-terracotta)]">
                  {dish.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-2xl font-bold mb-3 text-[var(--color-charcoal)] group-hover:text-[var(--color-terracotta)] transition-colors">
                  {dish.name}
                </h3>
                <p className="text-[var(--color-charcoal-light)] text-sm leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
