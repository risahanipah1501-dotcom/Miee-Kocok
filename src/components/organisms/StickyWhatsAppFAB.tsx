'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { useWhatsAppModalStore } from '@/store/useWhatsAppModalStore';

export const StickyWhatsAppFAB: React.FC = () => {
  const openModal = useWhatsAppModalStore((state) => state.openModal);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => openModal()}
        className="relative group flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-floating-fab transition-all duration-300 animate-pulsate-ring cursor-pointer focus:outline-none"
        aria-label="Hubungi WhatsApp Mie Kocok Mang Dadeng"
      >
        {/* Tooltip on hover */}
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-xl bg-broth-950 text-white font-sans text-xs font-bold whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-white/10">
          Chat WhatsApp (Fast Response)
        </span>

        <MessageSquare className="w-7 h-7 sm:w-8 sm:h-8 fill-white/20" />
      </motion.button>
    </div>
  );
};
