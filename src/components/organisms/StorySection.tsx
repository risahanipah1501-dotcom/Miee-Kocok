'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { StoryCard } from '@/components/molecules/StoryCard';
import { LEGACY_HIGHLIGHTS, HERITAGE_TIMELINE } from '@/data/storyData';
import { CheckCircle2, ShieldCheck, Flame, Award } from 'lucide-react';

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="py-24 md:py-32 bg-heritage-cream text-broth-950 relative overflow-hidden">
      {/* Decorative subtle background pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-heritage-sand/40 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-heritage-gold/10 rounded-full blur-3xl -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader
          badge="Heritage & History"
          title="Warisan Cita Rasa Kuliner Legendaris Kota Bandung"
          subtitle="Tiga dekade menjaga konsistensi resep otentik kaldu rempah dan kikil lembut tanpa bahan pengawet."
          align="left"
        />

        {/* Asymmetric Split-Screen Layout (Text on left, Image Grid on right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Rich Narrative & Highlight Items */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4 font-sans text-stone-700 text-base md:text-lg leading-relaxed">
              <p className="font-serif text-2xl font-bold text-broth-900 leading-snug">
                &ldquo;Bukan sekadar mie kocok, tapi tradisi rasa yang diwariskan dengan kebanggaan tinggi.&rdquo;
              </p>
              <p>
                Didirikan sejak awal era sembilan puluhan di jantung Kota Bandung, <strong>Mie Kocok Mang Dadeng</strong> 
                telah bertransformasi menjadi ikon destinasi culinary tourism wajib bagi wisatawan lokal maupun mancanegara.
              </p>
              <p>
                Kunci kelezatan legendaris kami terletak pada kuah kaldu sapi pekat yang direbus berjam-jam bersama 27 racikan rempah pilihan khas Nusantara, dipadukan dengan irisan kikil sapi super empuk yang dimasak hingga kelembutan maksimal.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {LEGACY_HIGHLIGHTS.map((item) => (
                <div
                  key={item.number}
                  className="p-4 rounded-xl bg-white/70 border border-stone-200 shadow-sm space-y-1.5 hover:border-heritage-crimson/30 transition-colors"
                >
                  <span className="text-xs font-serif font-bold text-heritage-crimson block">
                    {item.number}
                  </span>
                  <h4 className="font-serif font-bold text-sm text-broth-900">{item.title}</h4>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Quality Guarantee Pill */}
            <div className="p-4 rounded-2xl bg-broth-950 text-white flex items-center gap-4 shadow-xl">
              <div className="w-12 h-12 rounded-xl bg-heritage-gold/20 flex items-center justify-center text-heritage-gold flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-0.5 font-sans">
                <p className="text-xs font-bold text-heritage-gold uppercase tracking-wider">
                  Destinasi Wisata Kuliner Wajib Bandung
                </p>
                <p className="text-xs text-stone-300">
                  Direkomendasikan oleh Dinas Pariwisata & Media Kulinari Terkemuka.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Asymmetric Image Grid with Warm Sepia Hover Filter */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-4 sm:translate-y-6">
              <StoryCard
                imageSrc="https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&q=80&w=800"
                altText="Atraksi Pengocokan Mie Kocok"
                captionTitle="Resep Otentik 1990"
                captionSub="Kaldu Sapi 27 Rempah"
              />
              <div className="p-6 rounded-2xl bg-amber-900/10 border border-amber-900/20 text-broth-900 space-y-2">
                <h5 className="font-serif font-bold text-lg">Penyajian Teatrikal</h5>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Proses dikocok langsung di atas rebusan air panas mendidih menciptakan kelembutan tekstur mie dan tauge yang pas.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <StoryCard
                imageSrc="https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&q=80&w=800"
                altText="Ekstra Tulang Sumsum Melimpah"
                captionTitle="Sumsum Kaki Sapi"
                captionSub="Sensation culinary khas Mang Dadeng"
              />
              <StoryCard
                imageSrc="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
                altText="Irisan Kikil Sapi Soft-Boiled"
                captionTitle="Kikil Sapi Lembut"
                captionSub="Diproses Alami Tanpa Bahan Kimia"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
