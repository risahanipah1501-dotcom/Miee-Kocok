'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MenuItem } from '@/data/menuData';
import { formatRupiah } from '@/utils/formatters';
import { Badge } from '@/components/atoms/Badge';
import { Heading, Text } from '@/components/atoms/Typography';
import { ShoppingBag, Star } from 'lucide-react';
import { useWhatsAppModalStore } from '@/store/useWhatsAppModalStore';

interface MenuItemCardProps {
  item: MenuItem;
}

export const MenuItemCard: React.FC<MenuItemCardProps> = ({ item }) => {
  const openModal = useWhatsAppModalStore((state) => state.openModal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
      className="group bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-soft-lift transition-all duration-500 flex flex-col justify-between"
    >
      <div>
        {/* Image Container with overflow hidden for scale-105 zoom */}
        <div className="relative h-56 w-full overflow-hidden bg-stone-100">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover object-center transition-transform duration-700 ease-cinematic-expo group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Subtle vignette gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {item.isSpecialty && <Badge variant="gold">Signature</Badge>}
            {item.isPopular && <Badge variant="crimson">Popular</Badge>}
          </div>

          {/* Price Tag Badge floating bottom right */}
          <div className="absolute bottom-3 right-3 bg-broth-950/90 backdrop-blur-md text-white font-sans font-bold px-3.5 py-1.5 rounded-full text-sm shadow-md border border-white/10 z-10">
            {formatRupiah(item.price)}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-stone-500 uppercase tracking-wider">
            <span>{item.category}</span>
            {item.tags.length > 0 && <span>• {item.tags[0]}</span>}
          </div>

          <Heading as="h4" className="text-broth-900 text-lg group-hover:text-heritage-crimson transition-colors">
            {item.name}
          </Heading>

          <Text size="sm" muted className="line-clamp-3 leading-relaxed">
            {item.description}
          </Text>
        </div>
      </div>

      {/* Card Footer / Action */}
      <div className="px-6 pb-6 pt-2">
        <button
          onClick={() => openModal()}
          className="w-full py-2.5 px-4 rounded-xl bg-broth-800/5 hover:bg-heritage-crimson text-broth-900 hover:text-white font-sans text-xs font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 group/btn"
        >
          <ShoppingBag className="w-4 h-4 text-heritage-crimson group-hover/btn:text-white transition-colors" />
          <span>Pesan via WhatsApp</span>
        </button>
      </div>
    </motion.div>
  );
};
