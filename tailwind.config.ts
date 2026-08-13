import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        broth: {
          950: '#190E0A',
          900: '#2A1810',
          800: '#3E2723',
          700: '#5D4037',
          600: '#795548',
          500: '#8D6E63',
          100: '#EFEBE9',
          50: '#F5F2F0',
        },
        heritage: {
          cream: '#FAF6F0',
          beige: '#F5F5DC',
          sand: '#EFE6D5',
          gold: '#D4AF37',
          goldHover: '#B8860B',
          crimson: '#991B1B',
          crimsonHover: '#7F1D1D',
          darkText: '#1C1917',
          mutedText: '#57534E',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Merriweather', 'serif'],
        sans: ['var(--font-jakarta)', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft-lift': '0 20px 40px -15px rgba(62, 39, 35, 0.08), 0 0 15px -3px rgba(0, 0, 0, 0.04)',
        'premium-glow': '0 0 25px rgba(153, 27, 27, 0.25)',
        'floating-fab': '0 10px 30px rgba(37, 211, 102, 0.35)',
      },
      transitionTimingFunction: {
        'cinematic-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
      },
      animation: {
        'pulsate-ring': 'pulsateRing 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'subtle-float': 'subtleFloat 4s ease-in-out infinite',
      },
      keyframes: {
        pulsateRing: {
          '0%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(37, 211, 102, 0.7)' },
          '70%': { transform: 'scale(1.15)', boxShadow: '0 0 0 16px rgba(37, 211, 102, 0)' },
          '100%': { transform: 'scale(0.95)', boxShadow: '0 0 0 0 rgba(37, 211, 102, 0)' },
        },
        subtleFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
