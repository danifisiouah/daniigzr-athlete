'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { MobileMenu } from '@/components/nav/MobileMenu';
import { navLinks, navCta, siteConfig } from '@/content/landing';

/**
 * Barra de navegación superior, sticky al hacer scroll. Añade una sombra
 * discreta una vez el usuario ha desplazado la página para separarla del
 * contenido, sin recurrir a fondos con degradado ni glassmorphism pesado.
 */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Evita el scroll del body mientras el menú móvil está abierto.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  // Permite cerrar el menú móvil con la tecla Escape (navegación por teclado).
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  return (
    <>
    <header
      className={`sticky top-0 z-40 border-b bg-background/95 backdrop-blur transition-shadow duration-200 ${
        isScrolled ? 'border-border shadow-subtle' : 'border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex items-baseline gap-1.5 text-base font-semibold tracking-tight text-foreground"
        >
          <span>{siteConfig.professionalName}</span>
          <span className="hidden text-sm font-normal text-muted-foreground sm:inline">
            — {siteConfig.professionalRoleShort}
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <PrimaryButton href={navCta.href} className="!px-5 !py-2.5">
            {navCta.label}
          </PrimaryButton>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Abrir menú"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          className="rounded-full p-2 text-foreground transition-colors hover:bg-muted md:hidden"
        >
          <Menu className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>
    </header>

    <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} links={navLinks} />
    </>
  );
}
