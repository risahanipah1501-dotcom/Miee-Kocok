'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWhatsAppModalStore } from '@/store/useWhatsAppModalStore';
import { CONTACT_NODES } from '@/data/contactNodes';
import { ContactNodeCard } from '@/components/molecules/ContactNodeCard';
import { X, MessageSquare } from 'lucide-react';

export const WhatsAppModal: React.FC = () => {
  const { isOpen, closeModal } = useWhatsAppModalStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal Card Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
            className="relative w-full max-w-2xl bg-heritage-cream text-broth-950 rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-900/30 z-10 space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-stone-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-md">
                  <MessageSquare className="w-5 h-5 fill-white/20" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-broth-950">
                    Pilih Layanan Kontak WhatsApp
                  </h3>
                  <p className="font-sans text-xs text-stone-600">
                    Mie Kocok Mang Dadeng • Layanan Pelanggan & Reservasi
                  </p>
                </div>
              </div>

              <button
                onClick={closeModal}
                className="text-stone-400 hover:text-broth-950 p-1.5 rounded-full hover:bg-stone-200/60 transition-colors"
                aria-label="Tutup Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List of Contact Nodes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto pr-1">
              {CONTACT_NODES.map((node) => (
                <ContactNodeCard key={node.id} node={node} onSelect={closeModal} />
              ))}
            </div>

            {/* Modal Footer Note */}
            <div className="text-center pt-2 border-t border-stone-200">
              <p className="text-[11px] text-stone-500 font-sans">
                Operational Hours: Setiap Hari 09.00 - 22.00 WIB • Respon Cepat & Ramah
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
