'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/atoms/Button';
import { Menu as MenuIcon, X, Clock, MapPin, Phone } from 'lucide-react';
import { clsx } from 'clsx';
import { useWhatsAppModalStore } from '@/store/useWhatsAppModalStore';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const openModal = useWhatsAppModalStore((state) => state.openModal);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Heritage Story', href: '#story' },
    { name: 'Menu Highlight', href: '#menu' },
    { name: 'Reservasi B2B', href: '#reservation' },
    { name: 'Lokasi & Jam', href: '#location' },
  ];

  return (
    <header
      className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500 font-sans',
        isScrolled
          ? 'bg-broth-950/95 backdrop-blur-md shadow-xl py-3 border-b border-amber-900/20'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-heritage-crimson flex items-center justify-center text-white font-serif font-bold text-xl shadow-lg border border-heritage-gold/50 group-hover:scale-105 transition-transform">
            M
          </div>
          <div>
            <span className="font-serif font-bold text-lg md:text-xl text-heritage-cream tracking-tight block leading-none">
              Mie Kocok Mang Dadeng
            </span>
            <span className="text-[10px] font-sans text-amber-200/70 uppercase tracking-widest block mt-0.5">
              Legenda Bandung • Est. 1990s
            </span>
          </div>
        </a>

        {/* Desktop Anchor Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-wider text-stone-300 hover:text-heritage-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop Operational Badge & CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-amber-200 text-xs font-medium border border-white/10">
            <Clock className="w-3.5 h-3.5 text-heritage-gold" />
            <span>09.00 - 22.00 WIB</span>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              const el = document.getElementById('reservation');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Reservasi Rombongan
          </Button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-stone-200 hover:text-white p-2"
          aria-label="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-broth-950/98 border-b border-amber-900/30 px-6 py-6 space-y-4 animate-fadeIn">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-semibold uppercase tracking-wider text-stone-200 hover:text-heritage-gold py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <div className="flex items-center gap-2 text-amber-200 text-xs py-1">
              <Clock className="w-4 h-4 text-heritage-gold" />
              <span>Buka Setiap Hari: 09.00 - 22.00 WIB</span>
            </div>

            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => {
                setIsMobileMenuOpen(false);
                const el = document.getElementById('reservation');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Reservasi Rombongan
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
