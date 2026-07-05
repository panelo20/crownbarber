"use client";

import { Instagram, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-espresso py-16 px-6 border-t border-espresso-surface text-neutral-custom">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center space-y-8 md:space-y-0">
        <div>
          <a
            href="#"
            className="font-serif text-2xl tracking-[0.2em] text-cream hover:text-rose-dusty transition-colors uppercase block mb-4"
          >
            CROWN
          </a>
          <p className="text-xs text-neutral-custom max-w-sm font-light leading-relaxed">
            Crafted Cuts. Timeless Confidence. Rukan Wijaya Blok B12, Kebayoran Baru, Jakarta Selatan.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-8 gap-y-4">
          <a href="#services" className="text-xs font-semibold tracking-widest hover:text-rose-dusty transition-colors uppercase">
            SERVICES
          </a>
          <a href="#barbers" className="text-xs font-semibold tracking-widest hover:text-rose-dusty transition-colors uppercase">
            BARBERS
          </a>
          <a href="#gallery" className="text-xs font-semibold tracking-widest hover:text-rose-dusty transition-colors uppercase">
            GALLERY
          </a>
          <a href="#about" className="text-xs font-semibold tracking-widest hover:text-rose-dusty transition-colors uppercase">
            ABOUT
          </a>
        </div>

        <div className="flex space-x-4">
          <a
            href="https://instagram.com/crownbarbers"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-espresso-surface text-cream hover:text-rose-dusty hover:border-rose-dusty transition-all"
            aria-label="Instagram"
          >
            <Instagram size={16} />
          </a>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Crown%20Barbers%2C%20saya%20ingin%20booking%20jadwal%20grooming."
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-espresso-surface text-cream hover:text-rose-dusty hover:border-rose-dusty transition-all"
            aria-label="WhatsApp"
          >
            <Phone size={16} />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-espresso-surface flex flex-col md:flex-row justify-between items-center text-[10px] tracking-wider uppercase">
        <span>&copy; {currentYear} CROWN BARBERS. ALL RIGHTS RESERVED.</span>
        <span className="mt-2 md:mt-0">DESIGN BY CROWN CO.</span>
      </div>
    </footer>
  );
}
