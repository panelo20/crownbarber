"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="bg-espresso py-24 px-6 border-b border-espresso-surface text-center flex flex-col items-center">
      <div className="max-w-3xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-6 block"
        >
          EXPERIENCE THE RITUAL
        </motion.span>
        
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-3xl md:text-6xl tracking-widest text-cream uppercase leading-tight mb-10"
        >
          YOUR NEXT GREAT HAIRCUT STARTS HERE.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a
            href="https://wa.me/6281234567890?text=Halo%20Crown%20Barbers%2C%20saya%20ingin%20booking%20jadwal%20grooming."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-xs font-semibold tracking-[0.2em] bg-rose-dusty hover:bg-rose-deep text-espresso px-8 py-4 uppercase transition-colors"
          >
            BOOK VIA WHATSAPP
          </a>
        </motion.div>
      </div>
    </section>
  );
}
