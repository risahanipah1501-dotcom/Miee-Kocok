'use client';

import React from 'react';
import { ContactNode } from '@/data/contactNodes';
import { MessageSquare, PhoneCall, ExternalLink } from 'lucide-react';
import { buildDirectWhatsAppUrl } from '@/utils/formatters';
import { clsx } from 'clsx';

interface ContactNodeCardProps {
  node: ContactNode;
  onSelect?: () => void;
}

export const ContactNodeCard: React.FC<ContactNodeCardProps> = ({ node, onSelect }) => {
  const waUrl = buildDirectWhatsAppUrl(
    node.rawPhone,
    `Halo ${node.name}, saya ingin konsultasi mengenai layanan Mie Kocok Mang Dadeng.`
  );

  return (
    <div
      className={clsx(
        'p-5 rounded-2xl border transition-all duration-300 bg-white/80 hover:bg-white shadow-sm hover:shadow-md flex flex-col justify-between space-y-4',
        node.isPrimary ? 'border-heritage-crimson/50 ring-1 ring-heritage-crimson/20' : 'border-stone-200'
      )}
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-heritage-crimson bg-heritage-crimson/10 px-2.5 py-0.5 rounded-full">
            {node.role}
          </span>
          <span className="text-xs font-mono font-bold text-stone-500">{node.phone}</span>
        </div>

        <h4 className="font-serif font-bold text-base text-broth-900">{node.name}</h4>
        <p className="text-xs text-stone-600 leading-relaxed">{node.description}</p>
      </div>

      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onSelect}
        className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-sans text-xs font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
      >
        <MessageSquare className="w-4 h-4 fill-white/20" />
        <span>Chat via WhatsApp ({node.phone})</span>
        <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-70" />
      </a>
    </div>
  );
};
