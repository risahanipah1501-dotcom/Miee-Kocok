'use client';

import React from 'react';
import { MapPin, Clock, Phone, ExternalLink, ShieldCheck, Heart } from 'lucide-react';
import { CONTACT_NODES } from '@/data/contactNodes';
import { useWhatsAppModalStore } from '@/store/useWhatsAppModalStore';

export const Footer: React.FC = () => {
  const openModal = useWhatsAppModalStore((state) => state.openModal);

  return (
    <footer id="location" className="bg-broth-950 text-white pt-20 pb-12 border-t border-amber-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-heritage-crimson flex items-center justify-center text-white font-serif font-bold text-xl border border-heritage-gold/50">
                M
              </div>
              <span className="font-serif font-bold text-xl text-heritage-cream">
                Mie Kocok Mang Dadeng
              </span>
            </div>

            <p className="font-sans text-xs text-stone-300 leading-relaxed">
              Ikon kuliner legendaris Kota Bandung sejak era 1990-an. Menyajikan mie kocok kaldu sapi 27 rempah, kikil lembut empuk, dan ekstra sumsum tulang sapi segar setiap hari.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-amber-200">
              <Clock className="w-4 h-4 text-heritage-gold" />
              <span>Jam Operasional: 09.00 - 22.00 WIB (Buka Setiap Hari)</span>
            </div>
          </div>

          {/* Location & Address Col */}
          <div className="lg:col-span-4 space-y-4 font-sans">
            <h4 className="font-serif font-bold text-lg text-heritage-gold">
              Lokasi & Akses Bus Pariwisata
            </h4>

            <div className="space-y-3 text-xs text-stone-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-heritage-crimson flex-shrink-0 mt-0.5" />
                <span>
                  Jl. K.H. Ahmad Dahlan No. 67, Turangga, Kec. Lengkong, Kota Bandung, Jawa Barat 40264.
                </span>
              </div>

              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                <span className="text-[11px] font-bold text-heritage-gold uppercase tracking-wider block">
                  Aksesibilitas Kendaraan:
                </span>
                <p className="text-[11px] text-stone-400">
                  Dapat diakses bus pariwisata ukuran besar (40-59 seats). Dilengkapi juru parkir khusus & titik drop-off rombongan.
                </p>
              </div>

              <a
                href="https://maps.google.com/?q=Mie+Kocok+Mang+Dadeng+Bandung"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-heritage-gold hover:underline pt-1"
              >
                <span>Buka Google Maps & Petunjuk Arah</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Contact Nodes Col */}
          <div className="lg:col-span-4 space-y-4 font-sans">
            <h4 className="font-serif font-bold text-lg text-heritage-gold">
              Kontak WhatsApp Official
            </h4>

            <div className="space-y-2">
              {CONTACT_NODES.map((node) => (
                <button
                  key={node.id}
                  onClick={() => openModal(node)}
                  className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-between group"
                >
                  <div>
                    <p className="text-xs font-bold text-white group-hover:text-heritage-gold transition-colors">
                      {node.name}
                    </p>
                    <p className="text-[11px] text-stone-400">{node.phone} ({node.role})</p>
                  </div>
                  <Phone className="w-4 h-4 text-stone-400 group-hover:text-[#25D366] transition-colors" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Embedded Interactive Google Map */}
        <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10 h-64 md:h-80 w-full relative bg-stone-900">
          <iframe
            title="Lokasi Peta Mie Kocok Mang Dadeng Bandung"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.672457876807!2d107.6253457!3d-6.9297297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e8838a3d13bd%3A0x6b8db7fb2c86720d!2sMie%20Kocok%20Mang%20Dadeng!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'contrast(1.1) saturate(1.2)' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Bottom Copyright & Local SEO Notice */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-stone-400 gap-4 font-sans">
          <p>© {new Date().getFullYear()} Mie Kocok Mang Dadeng Bandung. All rights reserved.</p>
          <div className="flex items-center gap-1 text-stone-400">
            <span>Dibuat dengan dedikasi warisan rasa otentik Bandung</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
