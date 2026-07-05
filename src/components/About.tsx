"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="bg-espresso py-24 px-6 border-b border-espresso-surface scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-3 block">
              OUR ESSENCE
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-widest text-cream uppercase leading-tight">
              CRAFT, DETAIL, & RELATIONSHIP
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <p className="text-cream/80 font-light leading-relaxed text-base md:text-lg">
              Kami percaya bahwa potong rambut bukanlah sekadar transaksi komersial cepat. Di Crown Barbers, grooming adalah ritual sakral. Setiap potongan dirancang dengan dedikasi tinggi, disesuaikan dengan bentuk wajah dan karakter unik Anda.
            </p>
            <p className="text-cream/60 font-light leading-relaxed text-sm md:text-base">
              Berawal dari kecintaan terhadap budaya potong rambut klasik dan kebutuhan akan layanan personal modern, kami menggabungkan keahlian presisi tradisional dengan suasana industrial yang hangat. Di sini, Anda datang sebagai tamu dan pulang sebagai bagian dari komunitas kami yang penuh percaya diri.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
