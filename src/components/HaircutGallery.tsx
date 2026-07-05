"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const cuts = [
  {
    name: "Undercut",
    src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=600&auto=format&fit=crop",
    desc: "Potongan samping yang sangat pendek dengan bagian atas yang dibiarkan panjang untuk memberikan kontras yang berani dan modern.",
  },
  {
    name: "Buzz Cut",
    src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=600&auto=format&fit=crop",
    desc: "Potongan minimalis yang seragam di seluruh kepala, menonjolkan fitur wajah dengan kesan maskulin yang kuat dan ringkas.",
  },
  {
    name: "Slick Back",
    src: "https://images.unsplash.com/photo-1605497746444-ac9dbd43a4a2?q=80&w=600&auto=format&fit=crop",
    desc: "Gaya klasik disisir rapi ke belakang menggunakan pomade premium untuk tampilan necis yang elegan dan profesional.",
  },
  {
    name: "Textured Crop",
    src: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=600&auto=format&fit=crop",
    desc: "Gaya kasual bertekstur di bagian atas dengan fringe pendek di dahi, memberikan kesan santai namun tetap trendi.",
  },
  {
    name: "Pompadour",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    desc: "Gaya bervolume tinggi di bagian depan kepala dengan gradasi halus di bagian samping, ideal untuk acara formal.",
  },
  {
    name: "Taper Fade",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
    desc: "Gradasi halus dari kulit kepala hingga rambut tebal di bagian atas, memberikan kesan rapi dan presisi tinggi.",
  },
  {
    name: "Side Part",
    src: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop",
    desc: "Gaya belah samping klasik yang terstruktur, pilihan tepat bagi profesional muda yang mengutamakan kerapian.",
  },
  {
    name: "Classic Cut",
    src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=600&auto=format&fit=crop",
    desc: "Potongan rambut standar berkarakter abadi yang cocok untuk semua jenis rambut dan tidak pernah ketinggalan zaman.",
  },
];

export default function HaircutGallery() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhoto !== null) {
      setActivePhoto((prev) => (prev === 0 ? cuts.length - 1 : prev! - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhoto !== null) {
      setActivePhoto((prev) => (prev === cuts.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <section id="gallery" className="bg-espresso py-24 px-6 border-b border-espresso-surface scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-3 block">
            VISUAL PORTFOLIO
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-cream uppercase">
            HAIRCUT GALLERY
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {cuts.map((cut, index) => (
            <div
              key={index}
              onClick={() => setActivePhoto(index)}
              className="cursor-pointer group flex flex-col"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-espresso-surface relative mb-3">
                <Image
                  src={cut.src}
                  alt={cut.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-espresso/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-semibold tracking-widest text-cream bg-espresso/80 border border-cream/20 px-4 py-2 uppercase">
                    ZOOM VIEW
                  </span>
                </div>
              </div>
              <span className="font-serif text-lg tracking-wider text-cream uppercase group-hover:text-rose-dusty transition-colors">
                {cut.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {activePhoto !== null && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-espresso/95 flex items-center justify-center p-4 backdrop-blur-sm transition-all"
        >
          <button
            onClick={() => setActivePhoto(null)}
            className="absolute top-6 right-6 text-cream hover:text-rose-dusty transition-colors z-50"
            aria-label="Close Lightbox"
          >
            <X size={32} />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 p-3 border border-cream/10 text-cream hover:border-rose-dusty hover:text-rose-dusty transition-all bg-espresso-surface/40 backdrop-blur-sm"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full max-h-[85vh] flex flex-col md:flex-row bg-espresso-light border border-espresso-surface"
          >
            <div className="relative aspect-[3/4] md:w-1/2 min-h-[300px]">
              <Image
                src={cuts[activePhoto].src}
                alt={cuts[activePhoto].name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="p-8 md:w-1/2 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.3em] text-rose-dusty uppercase block mb-2">
                  HAIRCUT STYLE
                </span>
                <h3 className="font-serif text-3xl tracking-widest text-cream uppercase mb-6">
                  {cuts[activePhoto].name}
                </h3>
                <p className="text-cream/70 font-light leading-relaxed text-sm md:text-base">
                  {cuts[activePhoto].desc}
                </p>
              </div>
              <div className="mt-8">
                <a
                  href="https://wa.me/6281234567890?text=Halo%20Crown%20Barbers%2C%20saya%20ingin%20booking%20jadwal%20grooming."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-semibold tracking-widest bg-rose-dusty hover:bg-rose-deep text-espresso px-6 py-3 uppercase transition-colors"
                >
                  BOOK THIS STYLE
                </a>
              </div>
            </div>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-4 p-3 border border-cream/10 text-cream hover:border-rose-dusty hover:text-rose-dusty transition-all bg-espresso-surface/40 backdrop-blur-sm"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </section>
  );
}
