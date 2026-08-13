'use client';

import React from 'react';
import { Bus, Car } from 'lucide-react';
import { clsx } from 'clsx';

export interface RadioOption {
  value: 'bus_besar' | 'kendaraan_pribadi';
  label: string;
  sublabel: string;
  icon: 'bus' | 'car';
}

interface RadioGroupProps {
  label?: string;
  options: RadioOption[];
  value: 'bus_besar' | 'kendaraan_pribadi';
  onChange: (val: 'bus_besar' | 'kendaraan_pribadi') => void;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  options,
  value,
  onChange,
}) => {
  return (
    <div className="w-full space-y-2 font-sans">
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-broth-800">
          {label}
        </label>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((option) => {
          const isSelected = value === option.value;
          return (
            <div
              key={option.value}
              onClick={() => onChange(option.value)}
              className={clsx(
                'relative flex items-center p-3.5 rounded-xl border-2 cursor-pointer transition-all duration-300 select-none',
                isSelected
                  ? 'border-heritage-crimson bg-heritage-crimson/5 text-broth-950 shadow-sm'
                  : 'border-stone-200 bg-white/50 text-stone-600 hover:border-stone-300 hover:bg-white'
              )}
            >
              <div
                className={clsx(
                  'flex items-center justify-center w-10 h-10 rounded-lg mr-3 transition-colors',
                  isSelected
                    ? 'bg-heritage-crimson text-white'
                    : 'bg-stone-100 text-stone-500'
                )}
              >
                {option.icon === 'bus' ? (
                  <Bus className="w-5 h-5" />
                ) : (
                  <Car className="w-5 h-5" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-broth-900">{option.label}</p>
                <p className="text-[11px] text-stone-500">{option.sublabel}</p>
              </div>
              <div
                className={clsx(
                  'w-4 h-4 rounded-full border-2 flex items-center justify-center ml-2',
                  isSelected
                    ? 'border-heritage-crimson bg-heritage-crimson'
                    : 'border-stone-300'
                )}
              >
                {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
