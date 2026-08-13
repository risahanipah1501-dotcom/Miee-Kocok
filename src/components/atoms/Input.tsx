'use client';

import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, type = 'text', ...props }, ref) => {
    return (
      <div className="w-full space-y-1.5 font-sans relative group">
        {label && (
          <label className="block text-xs font-semibold uppercase tracking-wider text-broth-800">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            type={type}
            className={twMerge(
              clsx(
                'w-full px-4 py-3 bg-white/70 border border-stone-300 rounded-lg text-broth-950 placeholder-stone-400 font-medium text-sm transition-all duration-300 outline-none focus:bg-white focus:shadow-md',
                error && 'border-red-500 text-red-900 focus:border-red-500',
                className
              )
            )}
            {...props}
          />
          {/* Animated focus expanding bottom border */}
          <span
            className={clsx(
              'absolute bottom-0 left-1/2 -translate-x-1/2 h-[2.5px] w-0 bg-heritage-crimson transition-all duration-500 ease-cinematic-expo group-focus-within:w-full rounded-b-lg',
              error && 'bg-red-500'
            )}
          />
        </div>
        {error ? (
          <p className="text-xs font-medium text-red-600 animate-fadeIn">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-stone-500">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
