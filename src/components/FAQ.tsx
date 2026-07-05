"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Apakah saya harus melakukan booking terlebih dahulu?",
    answer: "Sangat disarankan untuk melakukan booking via WhatsApp agar Anda langsung mendapatkan slot tanpa harus menunggu antrean. Namun, kami tetap menerima walk-in jika slot barber sedang tersedia.",
  },
  {
    question: "Bagaimana cara melakukan reservasi jadwal?",
    answer: "Cukup klik tombol 'Book Appointment' di website ini untuk terhubung langsung dengan WhatsApp kami. Pilih layanan, barber favorit, serta waktu yang Anda inginkan, dan admin kami akan langsung mengonfirmasinya.",
  },
  {
    question: "Berapa lama durasi untuk satu sesi haircut?",
    answer: "Satu sesi standard haircut berkisar antara 45 hingga 60 menit. Durasi ini mencakup konsultasi bentuk wajah, pencucian rambut sebelum dan sesudah pemotongan, pemijatan ringan, serta styling akhir.",
  },
  {
    question: "Metode pembayaran apa saja yang diterima?",
    answer: "Kami menerima berbagai opsi pembayaran untuk memudahkan Anda, termasuk Tunai, Debit Card, Credit Card, serta pembayaran digital via QRIS (Gopay, OVO, ShopeePay, Dana, dll).",
  },
  {
    question: "Produk rambut apa yang digunakan di Crown Barbers?",
    answer: "Kami hanya menggunakan produk premium berlisensi internasional dan lokal berkualitas tinggi untuk menjaga kesehatan rambut dan kulit kepala Anda, mulai dari hair tonic hingga pomade styling khusus.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-espresso py-24 px-6 border-b border-espresso-surface scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-3 block">
            QUESTIONS & ANSWERS
          </span>
          <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-cream uppercase">
            FAQ
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border-b border-espresso-surface bg-espresso-light/20 transition-colors"
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                >
                  <span className="font-serif text-lg tracking-wider text-cream group-hover:text-rose-dusty transition-colors uppercase">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`text-neutral-custom group-hover:text-rose-dusty transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    size={20}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 text-cream/70 font-light leading-relaxed text-sm md:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
