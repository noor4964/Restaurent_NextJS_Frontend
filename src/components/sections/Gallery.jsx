"use client";

import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteData } from "@/data";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Atmosphere & Artistry" 
          subtitle="Our Gallery"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {siteData.images.gallery.map((src, index) => (
            <AnimateOnScroll 
              key={index} 
              delay={index * 0.1}
              className={`relative overflow-hidden group rounded-lg ${
                index === 0 || index === 3 ? "md:col-span-2 lg:col-span-2" : "col-span-1"
              }`}
            >
              <div className="h-64 lg:h-80 w-full relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={src} 
                  alt={`Gallery image ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
