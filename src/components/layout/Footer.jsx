"use client";

import Link from "next/link";
import { siteData } from "@/data";
import { Facebook, Instagram, Twitter } from "@/components/icons/Icons";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-charcoal)] text-[var(--color-cream)] pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="font-heading text-3xl font-bold mb-6 text-[var(--color-gold)]">
              {siteData.restaurantName}
            </h3>
            <p className="text-[var(--color-cream-dark)] leading-relaxed mb-6">
              Experience the finest culinary journey where traditional flavors meet modern innovation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-[var(--color-cream)] hover:text-[var(--color-gold)] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-[var(--color-cream)] hover:text-[var(--color-gold)] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-[var(--color-cream)] hover:text-[var(--color-gold)] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg uppercase tracking-wider font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Menu', 'Story', 'Gallery', 'Reservation'].map((item) => (
                <li key={item}>
                  <Link href={`#${item.toLowerCase()}`} className="text-[var(--color-cream-dark)] hover:text-[var(--color-gold)] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg uppercase tracking-wider font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-3 text-[var(--color-cream-dark)]">
              <li>{siteData.contact.address}</li>
              <li>{siteData.contact.phone}</li>
              <li>{siteData.contact.email}</li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-lg uppercase tracking-wider font-semibold mb-6">Opening Hours</h4>
            <div className="space-y-3 text-[var(--color-cream-dark)]">
              <p>Monday - Sunday</p>
              <p className="text-[var(--color-gold)] font-semibold">12:00 PM - 11:00 PM</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-[var(--color-cream-dark)]">
          <p>&copy; {new Date().getFullYear()} {siteData.restaurantName}. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-[var(--color-gold)]">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--color-gold)]">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
