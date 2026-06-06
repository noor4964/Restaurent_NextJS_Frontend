"use client";

import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteData } from "@/data";
import { Star } from "@/components/icons/Icons";

export default function Testimonials() {
  return (
    <section className="py-24 bg-[var(--color-cream)]">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Words From Our Guests" 
          subtitle="Testimonials"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          {siteData.testimonials.map((testimonial, index) => (
            <AnimateOnScroll 
              key={testimonial.id} 
              delay={index * 0.2}
              className="bg-white p-8 rounded-xl shadow-sm relative"
            >
              {/* Quotation mark decoration */}
              <div className="absolute top-4 right-6 text-6xl text-[var(--color-cream-dark)] font-serif opacity-50">
                &quot;
              </div>
              
              <div className="flex text-[var(--color-gold)] mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>
              
              <p className="text-[var(--color-charcoal-light)] italic mb-6 relative z-10 leading-relaxed">
                &quot;{testimonial.review}&quot;
              </p>
              
              <div className="font-heading font-bold text-lg text-[var(--color-charcoal)]">
                - {testimonial.name}
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
