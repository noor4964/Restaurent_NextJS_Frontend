"use client";

import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

export default function Reservation() {
  return (
    <section id="reservation" className="py-24 bg-[url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center bg-fixed relative">
      <div className="absolute inset-0 bg-[var(--color-charcoal)]/80 backdrop-blur-sm" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto bg-white p-10 md:p-14 rounded-xl shadow-2xl">
          <SectionHeading 
            title="Book Your Table" 
            subtitle="Reservation"
          />
          
          <form className="mt-10 space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                <input 
                  type="text" 
                  className="w-full border-b-2 border-gray-200 py-2 focus:outline-none focus:border-[var(--color-terracotta)] transition-colors bg-transparent"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full border-b-2 border-gray-200 py-2 focus:outline-none focus:border-[var(--color-terracotta)] transition-colors bg-transparent"
                  placeholder="Your email address"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                <input 
                  type="date" 
                  className="w-full border-b-2 border-gray-200 py-2 focus:outline-none focus:border-[var(--color-terracotta)] transition-colors bg-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                <select className="w-full border-b-2 border-gray-200 py-2 focus:outline-none focus:border-[var(--color-terracotta)] transition-colors bg-transparent">
                  <option>18:00</option>
                  <option>19:00</option>
                  <option>20:00</option>
                  <option>21:00</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Number of Guests</label>
                <select className="w-full border-b-2 border-gray-200 py-2 focus:outline-none focus:border-[var(--color-terracotta)] transition-colors bg-transparent">
                  {[1,2,3,4,5,6,7,8].map(num => (
                    <option key={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="pt-6 text-center">
              <Button type="submit" className="w-full md:w-auto">
                Confirm Reservation
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
