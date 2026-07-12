'use client';

import { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  as?: 'div' | 'li';
}

/**
 * Envoltorio reutilizable para la animación sutil de aparición al hacer scroll.
 * Centraliza el uso de useInView para no repetir la misma lógica en cada sección.
 */
export function Reveal({ children, className = '', delayMs = 0, as = 'div' }: RevealProps) {
  const { ref, isVisible } = useInView();
  const Tag = as;

  return (
    <Tag
      ref={ref as never}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
