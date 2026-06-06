"use client";

import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteData } from "@/data";
import Button from "@/components/ui/Button";

export default function Story() {
  return (
    <section id="story" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <AnimateOnScroll direction="right" className="w-full lg:w-1/2">
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-[var(--color-gold)] rounded-lg translate-x-4 translate-y-4" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={siteData.images.story} 
                alt="Our Story" 
                className="relative z-10 w-full h-[600px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll direction="left" className="w-full lg:w-1/2">
            <SectionHeading 
              title="A Passion for Flavor" 
              subtitle="Our Heritage"
              centered={false}
            />
            
            <div className="space-y-6 text-[var(--color-charcoal-light)] leading-relaxed text-lg">
              <p>
                Founded in the heart of the city, {siteData.restaurantName} began with a simple yet ambitious goal: to create a dining experience that feels both elegantly sophisticated and warmly inviting.
              </p>
              <p>
                Our Executive Chef brings years of experience from top culinary capitals, weaving together classic techniques with local, seasonal ingredients to create dishes that tell a story on every plate.
              </p>
              <p>
                Every detail, from the ambient lighting to the curated wine list, has been meticulously designed to ensure your visit is nothing short of extraordinary.
              </p>
            </div>

            <div className="mt-10">
              <Button href="#reservation">
                Experience It Yourself
              </Button>
            </div>
          </AnimateOnScroll>

        </div>
      </div>
    </section>
  );
}
