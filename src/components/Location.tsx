"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";

export default function Location() {
  return (
    <section id="location" className="relative bg-espresso py-24 px-6 border-b border-espresso-surface scroll-mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-4 flex flex-col justify-between bg-espresso-light border border-espresso-surface p-8 md:p-12">
          <div>
            <span className="text-xs font-semibold tracking-[0.3em] text-rose-dusty uppercase mb-3 block">
              VISIT US
            </span>
            <h2 className="font-serif text-3xl md:text-4xl tracking-widest text-cream uppercase mb-8">
              OUR LOCATION
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="text-rose-dusty flex-shrink-0 mt-1" size={20} strokeWidth={1.5} />
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-cream uppercase mb-1">
                    ADDRESS
                  </h4>
                  <p className="text-sm text-cream/70 font-light leading-relaxed">
                    Jl. Wijaya II No. 12, Kebayoran Baru, Jakarta Selatan, 12160
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="text-rose-dusty flex-shrink-0 mt-1" size={20} strokeWidth={1.5} />
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-cream uppercase mb-1">
                    HOURS
                  </h4>
                  <p className="text-sm text-cream/70 font-light leading-relaxed">
                    Setiap Hari: 10:00 - 21:00
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="text-rose-dusty flex-shrink-0 mt-1" size={20} strokeWidth={1.5} />
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-cream uppercase mb-1">
                    WHATSAPP
                  </h4>
                  <a
                    href="https://wa.me/6281234567890?text=Halo%20Crown%20Barbers%2C%20saya%20ingin%20booking%20jadwal%20grooming."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cream/70 font-light hover:text-rose-dusty transition-colors"
                  >
                    +62 812 3456 7890
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Instagram className="text-rose-dusty flex-shrink-0 mt-1" size={20} strokeWidth={1.5} />
                <div>
                  <h4 className="text-xs font-semibold tracking-wider text-cream uppercase mb-1">
                    INSTAGRAM
                  </h4>
                  <a
                    href="https://instagram.com/crownbarbers"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cream/70 font-light hover:text-rose-dusty transition-colors"
                  >
                    @crownbarbers.id
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 relative min-h-[350px] lg:min-h-full border border-espresso-surface">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2166661139414!2d106.80436857606771!3d-6.235142161066072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f159a68a5293%3A0xd653fa6be39a8c88!2sKebayoran%20Baru!5e0!3m2!1sid!2sid!4v1719999999999!5m2!1sid!2sid"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Crown Barbers Map"
          />
        </div>
      </div>
    </section>
  );
}
