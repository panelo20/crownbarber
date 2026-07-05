"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Adrian Pratama",
    role: "Creative Director",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    quote: "Potongan rambut paling detail yang pernah saya rasakan. Barber mendengarkan keinginan saya dan memberikan saran gaya yang sangat tepat dengan struktur wajah saya.",
    rating: 5,
  },
  {
    name: "Dimas Anggara",
    role: "Software Engineer",
    src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    quote: "Tempatnya sangat nyaman, kopinya enak, dan pelayanannya nomor satu. Ritual cuci rambut dan pijat leher setelah potong benar-benar membuat rileks.",
    rating: 5,
  },
  {
    name: "Rizky Fauzi",
    role: "Founder Creative Studio",
    src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200&auto=format&fit=crop",
    quote: "Proses booking lewat WhatsApp sangat cepat dan mudah. Datang langsung dilayani tanpa antre. Kualitas potongan rambut dan trim brewok di atas rata-rata.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => {
    setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const next = () => {
    setActive((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="bg-espresso py-24 px-6 border-b border-espresso-surface">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-3 block">
            SOCIAL PROOF
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-cream uppercase">
            TESTIMONIALS
          </h2>
          <div className="flex items-center justify-center space-x-1 mt-4">
            <Star className="text-rose-dusty fill-rose-dusty" size={16} />
            <span className="text-xs font-semibold tracking-widest text-cream/80">
              4.9 RATING ON GOOGLE REVIEWS
            </span>
          </div>
        </div>

        <div className="relative min-h-[300px] flex flex-col items-center justify-center text-center bg-espresso-light border border-espresso-surface p-8 md:p-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="flex space-x-1 mb-6">
                {[...Array(testimonials[active].rating)].map((_, i) => (
                  <Star key={i} className="text-rose-dusty fill-rose-dusty" size={16} />
                ))}
              </div>

              <blockquote className="font-serif text-xl md:text-2xl italic leading-relaxed text-cream mb-8">
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>

              <div className="flex items-center space-x-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-rose-dusty/20">
                  <Image
                    src={testimonials[active].src}
                    alt={testimonials[active].name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div className="text-left">
                  <h4 className="font-serif text-base tracking-wider text-cream uppercase">
                    {testimonials[active].name}
                  </h4>
                  <span className="text-[10px] tracking-widest text-neutral-custom uppercase">
                    {testimonials[active].role}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex space-x-3 mt-12">
            <button
              onClick={prev}
              className="p-3 border border-espresso-surface text-cream hover:border-rose-dusty hover:text-rose-dusty transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="p-3 border border-espresso-surface text-cream hover:border-rose-dusty hover:text-rose-dusty transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
