"use client";

import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteData } from "@/data";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Location & Contact"
        />

        <div className="flex flex-col lg:flex-row gap-12 mt-16">
          <AnimateOnScroll direction="right" className="w-full lg:w-1/3">
            <div className="bg-[var(--color-cream)] p-10 rounded-xl h-full flex flex-col justify-center">
              <div className="mb-8">
                <h4 className="font-heading text-xl font-bold mb-3 text-[var(--color-charcoal)]">Address</h4>
                <p className="text-[var(--color-charcoal-light)]">{siteData.contact.address}</p>
              </div>
              <div className="mb-8">
                <h4 className="font-heading text-xl font-bold mb-3 text-[var(--color-charcoal)]">Contact</h4>
                <p className="text-[var(--color-charcoal-light)] mb-1">Phone: {siteData.contact.phone}</p>
                <p className="text-[var(--color-charcoal-light)]">Email: {siteData.contact.email}</p>
              </div>
              <div>
                <h4 className="font-heading text-xl font-bold mb-3 text-[var(--color-charcoal)]">Hours</h4>
                <p className="text-[var(--color-charcoal-light)]">{siteData.contact.openingHours}</p>
              </div>
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="left" className="w-full lg:w-2/3">
            {/* Placeholder for a map */}
            <div className="bg-gray-200 w-full h-[400px] lg:h-full rounded-xl overflow-hidden relative group flex items-center justify-center">
               {/* In a real app, this would be an iframe from Google Maps */}
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-50 grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100" />
               <div className="relative z-10 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full font-semibold shadow-lg text-[var(--color-charcoal)]">
                 Interactive Map Placeholder
               </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
