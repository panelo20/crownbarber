"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const services = [
  { name: "Haircut", price: "Rp50.000" },
  { name: "Kids Haircut", price: "Rp40.000" },
  { name: "Beard Trim", price: "Rp35.000" },
  { name: "Hair Styling", price: "Rp30.000" },
  { name: "Hair Wash", price: "Rp25.000" },
  { name: "Premium Grooming Package", price: "Rp120.000" },
];

export default function PriceList() {
  return (
    <section id="services" className="bg-espresso py-24 px-6 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden bg-rose-dusty text-espresso">
          <div className="lg:col-span-7 p-8 md:p-16 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold tracking-[0.3em] uppercase opacity-70 mb-4 block">
                PRICING & SERVICES
              </span>
              <h2 className="font-serif text-3xl md:text-5xl tracking-widest uppercase mb-12">
                OUR MENU
              </h2>

              <div className="space-y-8">
                {services.map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-end justify-between group"
                  >
                    <span className="font-serif text-lg md:text-xl tracking-wider uppercase">
                      {service.name}
                    </span>
                    <div className="flex-grow mx-4 border-b border-espresso/20 group-hover:border-espresso/45 transition-colors mb-2" />
                    <span className="font-mono text-sm md:text-base font-semibold tracking-wider">
                      {service.price}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="mt-16">
              <a
                href="https://wa.me/6281234567890?text=Halo%20Crown%20Barbers%2C%20saya%20ingin%20booking%20jadwal%20grooming."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold tracking-[0.2em] bg-espresso hover:bg-espresso-light text-cream px-8 py-4 transition-colors uppercase"
              >
                BOOKING SEKARANG
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[350px] lg:min-h-full">
            <Image
              src="https://images.unsplash.com/photo-1605497746444-ac9dbd43a4a2?q=80&w=800&auto=format&fit=crop"
              alt="Barber working on haircut"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
