'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'ghost' | 'outline' | 'whatsapp' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  className,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-sans font-semibold tracking-wide rounded-full overflow-hidden transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-broth-800 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

  const variants = {
    primary:
      'bg-heritage-crimson text-white shadow-lg shadow-heritage-crimson/25 hover:shadow-heritage-crimson/40 focus:ring-heritage-crimson',
    gold:
      'bg-heritage-gold text-broth-950 shadow-lg shadow-heritage-gold/25 hover:shadow-heritage-gold/40 focus:ring-heritage-gold',
    ghost:
      'bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 hover:border-white/40',
    outline:
      'bg-transparent border-2 border-broth-800 text-broth-800 hover:text-white',
    whatsapp:
      'bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 focus:ring-[#25D366]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs gap-1.5',
    md: 'px-6 py-3 text-sm gap-2',
    lg: 'px-8 py-4 text-base gap-2.5',
  };

  // Background color sweep overlay color based on variant
  const sweepOverlayColors = {
    primary: 'bg-heritage-crimsonHover',
    gold: 'bg-heritage-goldHover',
    ghost: 'bg-white/30',
    outline: 'bg-broth-800',
    whatsapp: 'bg-[#20ba5a]',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      {...props}
    >
      {/* Background color sweep effect (using pseudo element container with transform origin left) */}
      <span
        aria-hidden="true"
        className={clsx(
          'absolute inset-0 w-full h-full transform -translate-x-full transition-transform duration-500 ease-cinematic-expo group-hover:translate-x-0 origin-left',
          sweepOverlayColors[variant]
        )}
      />

      {/* Button content */}
      <span className="relative z-10 flex items-center gap-2">
        {icon && <span className="transition-transform group-hover:scale-110 duration-300">{icon}</span>}
        {children}
      </span>
    </motion.button>
  );
};
