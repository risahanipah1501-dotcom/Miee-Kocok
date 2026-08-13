'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { ArrowDown, MapPin, Sparkles, Star } from 'lucide-react';

export const HeroSection: React.FC = () => {
  // Staggered fade-up animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.19, 1, 0.22, 1], // Custom cubic-bezier per prompt spec!
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-broth-950">
      {/* Visual: Edge-to-edge high-resolution background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=90&w=1920"
          alt="Cinematic Broth Pour Mie Kocok Mang Dadeng"
          fill
          priority
          className="object-cover object-center filter brightness-90 scale-105"
          sizes="100vw"
        />
        {/* Subtle dark overlay (40% opacity) for text readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        {/* Gradient vignette edges */}
        <div className="absolute inset-0 bg-gradient-to-t from-broth-950 via-transparent to-black/60" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6 md:space-y-8 flex flex-col items-center"
        >
          {/* Heritage Badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
              <Sparkles className="w-4 h-4 text-heritage-gold animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-widest text-amber-200">
                Gastronomy Heritage • Turangga, Bandung
              </span>
            </div>
          </motion.div>

          {/* Main Direct & Authoritative Copy Headline */}
          <motion.div variants={itemVariants} className="max-w-4xl space-y-3">
            <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] text-heritage-cream drop-shadow-md">
              Legenda Kuliner Bandung. <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-heritage-cream via-heritage-gold to-amber-200">
                Kualitas Tanpa Kompromi
              </span>{' '}
              Sejak Era 90-an.
            </h1>
          </motion.div>

          {/* Subheadline / Value Proposition */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-base sm:text-lg md:text-xl font-sans text-stone-200 leading-relaxed font-normal"
          >
            Kaldu sapi gurih berbumbu rempah rahasia, irisan kikil lembut meleleh, tauge segar, 
            dan ekstra tulang kaki sapi sumsum melimpah. Pengalaman kuliner teatrikal otentik di Kota Kembang.
          </motion.p>

          {/* CTA Buttons: Primary & Secondary */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 w-full sm:w-auto"
          >
            <Button
              variant="primary"
              size="lg"
              className="w-full sm:w-auto text-base"
              onClick={() => {
                const el = document.getElementById('reservation');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Reservasi Rombongan
            </Button>

            <Button
              variant="ghost"
              size="lg"
              className="w-full sm:w-auto text-base"
              onClick={() => {
                const el = document.getElementById('menu');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Lihat Menu Highlights
            </Button>
          </motion.div>

          {/* Trust Indicators / Social Proof */}
          <motion.div
            variants={itemVariants}
            className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs font-medium text-amber-100/80 border-t border-white/10 w-full max-w-2xl"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-heritage-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-heritage-gold" />
                ))}
              </div>
              <span>4.8/5 (3,500+ Google Reviews)</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-heritage-gold" />
              <span>Jl. K.H. Ahmad Dahlan No. 67, Bandung</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-white/50 hover:text-white transition-colors cursor-pointer animate-subtle-float">
        <a href="#story" aria-label="Scroll Down">
          <ArrowDown className="w-5 h-5" />
        </a>
      </div>
    </section>
  );
};
