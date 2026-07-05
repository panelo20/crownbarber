"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1200&auto=format&fit=crop"
          alt="Crown Barbers Interior"
          fill
          priority
          className="object-cover object-center filter brightness-[0.25]"
          sizes="100vw"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-xs md:text-sm font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-6"
        >
          Where Grooming Becomes a Ritual
        </motion.p>

        <motion.h1
          initial={{ filter: "blur(10px)", opacity: 0 }}
          animate={{ filter: "blur(0px)", opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="font-serif text-5xl md:text-8xl tracking-[0.25em] text-cream uppercase leading-none mb-6"
        >
          CROWN BARBERS
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="text-sm md:text-lg max-w-xl text-cream/70 font-light leading-relaxed mb-10"
        >
          Grooming modern dengan sentuhan personal — dikerjakan oleh barber profesional yang paham gaya kamu.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="https://wa.me/6281234567890?text=Halo%20Crown%20Barbers%2C%20saya%20ingin%20booking%20jadwal%20grooming."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-xs font-semibold tracking-[0.2em] bg-rose-dusty hover:bg-rose-deep text-espresso px-8 py-4 transition-all duration-300 uppercase shadow-lg shadow-rose-dusty/10"
          >
            BOOK APPOINTMENT
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto text-xs font-semibold tracking-[0.2em] border border-cream/20 hover:border-rose-dusty text-cream hover:text-rose-dusty px-8 py-4 transition-all duration-300 uppercase"
          >
            EXPLORE SERVICES
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="text-[10px] font-semibold tracking-[0.3em] text-neutral-custom uppercase mb-2">SCROLL</span>
        <div className="w-[1px] h-12 bg-cream/20 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-rose-dusty"
          />
        </div>
      </div>
    </section>
  );
}
