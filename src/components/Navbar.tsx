"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "SERVICES", href: "#services" },
    { label: "BARBERS", href: "#barbers" },
    { label: "GALLERY", href: "#gallery" },
    { label: "ABOUT", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "LOCATION", href: "#location" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-espresso/90 backdrop-blur-md border-b border-espresso-surface py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            href="#"
            className="font-serif text-2xl tracking-[0.2em] text-cream hover:text-rose-dusty transition-colors"
          >
            CROWN
          </a>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-medium tracking-widest text-neutral-custom hover:text-rose-dusty transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/6281234567890?text=Halo%20Crown%20Barbers%2C%20saya%20ingin%20booking%20jadwal%20grooming."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold tracking-widest bg-rose-dusty hover:bg-rose-deep text-espresso px-5 py-2.5 transition-colors uppercase"
            >
              BOOK NOW
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-cream hover:text-rose-dusty transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="absolute bottom-0 left-0 h-[2px] bg-rose-dusty transition-all duration-100" style={{ width: `${scrollProgress}%` }} />
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-40 bg-espresso flex flex-col justify-center items-center space-y-8 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="font-serif text-2xl tracking-widest text-cream hover:text-rose-dusty transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/6281234567890?text=Halo%20Crown%20Barbers%2C%20saya%20ingin%20booking%20jadwal%20grooming."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="font-serif text-lg tracking-widest bg-rose-dusty hover:bg-rose-deep text-espresso px-8 py-3 transition-colors"
          >
            BOOK APPOINTMENT
          </a>
        </div>
      )}
    </>
  );
}
