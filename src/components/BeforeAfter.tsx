"use client";

import { useState, useRef } from "react";
import Image from "next/image";

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section className="bg-espresso py-24 px-6 border-b border-espresso-surface">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-3 block">
            TRANSFORMATION
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-cream uppercase">
            BEFORE & AFTER
          </h2>
        </div>

        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="relative aspect-video w-full overflow-hidden bg-espresso-surface cursor-ew-resize border border-espresso-surface"
        >
          <div className="absolute inset-0 select-none">
            <Image
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1200&auto=format&fit=crop"
              alt="After haircut"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 800px"
              priority
            />
            <div className="absolute right-4 top-4 bg-espresso/80 border border-cream/10 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-cream uppercase">
              AFTER
            </div>
          </div>

          <div
            className="absolute inset-0 select-none"
            style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
          >
            <Image
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&auto=format&fit=crop"
              alt="Before haircut"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 800px"
              priority
            />
            <div className="absolute left-4 top-4 bg-espresso/80 border border-cream/10 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-cream uppercase">
              BEFORE
            </div>
          </div>

          <div
            className="absolute top-0 bottom-0 w-[2px] bg-rose-dusty pointer-events-none"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-rose-dusty text-espresso flex items-center justify-center font-bold text-xs shadow-lg">
              ↔
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
