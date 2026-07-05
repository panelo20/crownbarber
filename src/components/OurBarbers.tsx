"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const barbers = [
  {
    name: "Ahmad Dani",
    role: "Master Barber",
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&auto=format&fit=crop",
    bio: "Berpengalaman lebih dari 8 tahun dalam potongan klasik dan modern styling.",
  },
  {
    name: "Budi Santoso",
    role: "Senior Stylist",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
    bio: "Spesialis dalam textured crop, buzz cut, dan penyesuaian gaya rambut sesuai bentuk wajah.",
  },
  {
    name: "Rian Hidayat",
    role: "Beard Specialist",
    src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop",
    bio: "Ahli dalam perawatan brewok premium, beard trimming, dan wet shaving ritual.",
  },
  {
    name: "Hendrik Wijaya",
    role: "Hair & Scalp Specialist",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    bio: "Ahli perawatan rambut dan kulit kepala dengan pijatan relaksasi khas Crown.",
  },
];

export default function OurBarbers() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? barbers.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === barbers.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="barbers" className="bg-espresso py-24 px-6 border-b border-espresso-surface scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-3 block">
            CRAFTED BY HANDS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-cream uppercase">
            OUR BARBERS
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-espresso-light border border-espresso-surface p-6 md:p-12">
            <div className="md:col-span-5 relative aspect-[3/4] overflow-hidden group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ filter: "blur(5px)", opacity: 0 }}
                  animate={{ filter: "blur(0px)", opacity: 1 }}
                  exit={{ filter: "blur(5px)", opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full relative"
                >
                  <Image
                    src={barbers[currentIndex].src}
                    alt={barbers[currentIndex].name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-espresso/40 group-hover:bg-espresso/20 transition-colors duration-300" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="md:col-span-7 flex flex-col justify-between min-h-[250px]">
              <div>
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="text-xs font-semibold tracking-widest text-rose-dusty uppercase">
                    {barbers[currentIndex].role}
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl tracking-widest text-cream uppercase mt-2 mb-6">
                    {barbers[currentIndex].name}
                  </h3>
                  <p className="text-cream/70 font-light leading-relaxed text-sm md:text-base">
                    {barbers[currentIndex].bio}
                  </p>
                </motion.div>
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-espresso-surface">
                <div className="flex space-x-2">
                  {barbers.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        index === currentIndex ? "bg-rose-dusty w-6" : "bg-neutral-custom/30"
                      }`}
                      aria-label={`Go to barber ${index + 1}`}
                    />
                  ))}
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={prevSlide}
                    className="p-3 border border-espresso-surface text-cream hover:border-rose-dusty hover:text-rose-dusty transition-all"
                    aria-label="Previous barber"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="p-3 border border-espresso-surface text-cream hover:border-rose-dusty hover:text-rose-dusty transition-all"
                    aria-label="Next barber"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
