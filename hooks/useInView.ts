'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Hook ligero para animaciones de "aparición al hacer scroll" sin depender de
 * ninguna librería de animación. Usa IntersectionObserver nativo y respeta
 * `prefers-reduced-motion` (en ese caso el elemento se muestra visible desde
 * el principio, sin animar).
 *
 * Uso:
 *   const { ref, isVisible } = useInView();
 *   <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: IntersectionObserverInit = { threshold: 0.15 }
) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, isVisible };
}
