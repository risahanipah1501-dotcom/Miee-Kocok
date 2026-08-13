'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface StoryCardProps {
  imageSrc: string;
  altText: string;
  captionTitle: string;
  captionSub: string;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  imageSrc,
  altText,
  captionTitle,
  captionSub,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="relative rounded-2xl overflow-hidden shadow-2xl group border border-amber-900/20"
    >
      <div className="relative h-[380px] md:h-[480px] w-full overflow-hidden bg-broth-950">
        {/* Image with warm sepia filter that transitions to full color on mouse hover */}
        <Image
          src={imageSrc}
          alt={altText}
          fill
          className="object-cover object-center filter sepia-[0.35] brightness-90 transition-all duration-500 ease-in-out group-hover:sepia-0 group-hover:scale-105 group-hover:brightness-100"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-broth-950 via-broth-950/20 to-transparent" />

        {/* Text Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 space-y-1">
          <p className="font-serif text-2xl text-heritage-cream font-bold group-hover:text-heritage-gold transition-colors">
            {captionTitle}
          </p>
          <p className="font-sans text-xs md:text-sm text-amber-200/80 font-medium tracking-wide">
            {captionSub}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
