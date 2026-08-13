import React from 'react';
import { Badge } from '@/components/atoms/Badge';
import { Heading, Text } from '@/components/atoms/Typography';
import { clsx } from 'clsx';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  theme?: 'light' | 'dark';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
}) => {
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <div className={clsx('flex flex-col space-y-3 max-w-3xl mb-12 md:mb-16', alignmentClasses[align])}>
      {badge && (
        <Badge variant={theme === 'dark' ? 'gold' : 'crimson'} size="md">
          {badge}
        </Badge>
      )}

      <Heading
        as="h2"
        className={clsx(theme === 'dark' ? 'text-heritage-cream' : 'text-broth-950')}
      >
        {title}
      </Heading>

      {subtitle && (
        <Text
          size="lg"
          muted={theme === 'light'}
          className={clsx('max-w-2xl', theme === 'dark' && 'text-amber-100/80')}
        >
          {subtitle}
        </Text>
      )}
    </div>
  );
};
