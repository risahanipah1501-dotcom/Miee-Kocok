import React from 'react';
import { clsx } from 'clsx';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  children: React.ReactNode;
  variant?: 'serif' | 'sans';
}

export const Heading: React.FC<HeadingProps> = ({
  as: Component = 'h2',
  children,
  variant = 'serif',
  className,
  ...props
}) => {
  const fontClass = variant === 'serif' ? 'font-serif font-bold' : 'font-sans font-extrabold';

  const sizeClasses = {
    h1: 'text-4xl md:text-5xl lg:text-6xl leading-[1.15] tracking-tight',
    h2: 'text-3xl md:text-4xl lg:text-5xl leading-tight tracking-tight',
    h3: 'text-2xl md:text-3xl leading-snug',
    h4: 'text-xl md:text-2xl leading-snug',
  };

  return (
    <Component
      className={clsx(fontClass, sizeClasses[Component], className)}
      {...props}
    >
      {children}
    </Component>
  );
};

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
  size?: 'xs' | 'sm' | 'base' | 'lg' | 'xl';
  muted?: boolean;
}

export const Text: React.FC<TextProps> = ({
  children,
  size = 'base',
  muted = false,
  className,
  ...props
}) => {
  const sizeClasses = {
    xs: 'text-xs leading-relaxed',
    sm: 'text-sm leading-relaxed',
    base: 'text-base leading-relaxed',
    lg: 'text-lg leading-relaxed',
    xl: 'text-xl leading-relaxed',
  };

  return (
    <p
      className={clsx(
        'font-sans font-normal',
        sizeClasses[size],
        muted ? 'text-stone-600' : 'text-broth-950',
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
};
