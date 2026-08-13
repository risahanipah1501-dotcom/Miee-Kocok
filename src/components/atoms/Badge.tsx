import React from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'crimson' | 'dark' | 'outline';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gold',
  size = 'md',
}) => {
  const variantClasses = {
    gold: 'bg-heritage-gold/15 text-broth-900 border border-heritage-gold/40',
    crimson: 'bg-heritage-crimson/10 text-heritage-crimson border border-heritage-crimson/30',
    dark: 'bg-broth-800 text-white',
    outline: 'bg-transparent text-broth-700 border border-stone-300',
  };

  const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-[10px]',
    md: 'px-3 py-1 text-xs',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center font-sans font-semibold tracking-wide uppercase rounded-full select-none',
        variantClasses[variant],
        sizeClasses[size]
      )}
    >
      {children}
    </span>
  );
};
