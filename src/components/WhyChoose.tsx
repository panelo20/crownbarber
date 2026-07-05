"use client";

import { motion } from "framer-motion";
import { Scissors, Sparkles, Shield, Sofa, Clock, MessagesSquare } from "lucide-react";

const features = [
  {
    icon: Scissors,
    title: "Professional Barber",
    desc: "Dikerjakan oleh barber berlisensi dengan keahlian presisi tinggi.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    desc: "Menggunakan pomade, tonik, dan sampo kelas dunia untuk kesehatan rambut Anda.",
  },
  {
    icon: Shield,
    title: "Hygienic Equipment",
    desc: "Sterilisasi alat secara menyeluruh sebelum dan sesudah setiap sesi grooming.",
  },
  {
    icon: Sofa,
    title: "Comfortable Lounge",
    desc: "Nikmati kopi artisan hangat di ruang tunggu eksklusif bernuansa industrial.",
  },
  {
    icon: Clock,
    title: "Fast Booking",
    desc: "Sistem reservasi WhatsApp instan kurang dari 3 klik tanpa antre lama.",
  },
  {
    icon: MessagesSquare,
    title: "Personalized Consultation",
    desc: "Konsultasi bentuk wajah dan arah pertumbuhan rambut sebelum pemotongan.",
  },
];

export default function WhyChoose() {
  return (
    <section className="bg-espresso-light py-24 px-6 border-b border-espresso-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-3 block">
            OUR ADVANTAGES
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-cream uppercase">
            WHY CHOOSE CROWN
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col space-y-4"
            >
              <div className="w-12 h-12 flex items-center justify-center border border-rose-dusty/20 text-rose-dusty rounded-none">
                <feature.icon strokeWidth={1} size={24} />
              </div>
              <h3 className="font-serif text-xl tracking-wider text-cream uppercase">
                {feature.title}
              </h3>
              <p className="text-cream/70 font-light leading-relaxed text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
