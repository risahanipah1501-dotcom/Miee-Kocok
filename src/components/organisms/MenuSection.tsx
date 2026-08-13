'use client';

import React from 'react';
import { SectionHeader } from '@/components/molecules/SectionHeader';
import { MenuItemCard } from '@/components/molecules/MenuItemCard';
import { MENU_ITEMS } from '@/data/menuData';
import { useMenuStore } from '@/store/useMenuStore';
import { clsx } from 'clsx';
import { Button } from '@/components/atoms/Button';
import { MessageSquare } from 'lucide-react';
import { useWhatsAppModalStore } from '@/store/useWhatsAppModalStore';

export const MenuSection: React.FC = () => {
  const { activeCategory, setActiveCategory } = useMenuStore();
  const openModal = useWhatsAppModalStore((state) => state.openModal);

  const categories = [
    { id: 'all', label: 'Semua Menu' },
    { id: 'makanan', label: 'Mie Kocok & Makanan' },
    { id: 'ekstra', label: 'Ekstra Toping' },
    { id: 'minuman', label: 'Minuman & Dessert' },
  ] as const;

  const filteredItems = activeCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 md:py-32 bg-white text-broth-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Price Range Highlight */}
        <SectionHeader
          badge="High-Conversion Showcase"
          title="Daftar Menu Spektakuler & Harga Rempah Otentik"
          subtitle="Nikmati aneka hidangan mie kocok resep asli keluarga dengan kisaran harga yang ramah dan terjangkau (Rp5.000 - Rp47.000)."
          align="center"
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={clsx(
                'px-5 py-2.5 rounded-full font-sans text-xs font-bold tracking-wide transition-all duration-300 select-none cursor-pointer',
                activeCategory === cat.id
                  ? 'bg-broth-950 text-heritage-gold shadow-md scale-105'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-broth-900'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3-Column CSS Grid Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 p-8 md:p-10 rounded-3xl bg-gradient-to-r from-broth-950 via-broth-900 to-broth-950 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl border border-amber-900/30">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-heritage-gold">
              Pemesanan Langsung & Takeaway
            </span>
            <h3 className="font-serif font-bold text-2xl md:text-3xl text-heritage-cream">
              Ingin Pesan Kuah Terpisah atau Bawa Pulang?
            </h3>
            <p className="text-xs md:text-sm text-stone-300 max-w-xl">
              Kami menyediakan kemasan khusus kedap udara untuk menjaga kehangatan kaldu sapi hingga tiba di lokasi tujuan Anda.
            </p>
          </div>

          <Button
            variant="whatsapp"
            size="lg"
            className="flex-shrink-0"
            icon={<MessageSquare className="w-5 h-5 fill-white/20" />}
            onClick={() => openModal()}
          >
            Pesan Takeaway Sekarang
          </Button>
        </div>
      </div>
    </section>
  );
};
