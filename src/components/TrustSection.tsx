"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "5+", label: "Professional Barbers" },
  { value: "1000+", label: "Happy Customers" },
  { value: "4.9", label: "Google Rating" },
  { value: "5", label: "Years Experience" },
];

export default function TrustSection() {
  return (
    <section className="bg-espresso-light py-20 px-6 border-b border-espresso-surface">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center flex flex-col items-center"
            >
              <span className="font-serif text-5xl md:text-6xl tracking-wider text-rose-dusty block mb-3 font-semibold">
                {stat.value}
              </span>
              <span className="text-[10px] md:text-xs font-semibold tracking-[0.2em] text-cream/70 uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
