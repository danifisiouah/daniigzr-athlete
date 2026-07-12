'use client';

import { X } from 'lucide-react';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { navCta, siteConfig } from '@/content/landing';

interface NavLink {
  label: string;
  href: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLink[];
}

/**
 * Menú de navegación accesible para móvil. Se muestra como panel a pantalla
 * completa cuando isOpen es true. Los enlaces cierran el menú al pulsarlos
 * para que el scroll suave hacia la sección se vea sin el overlay encima.
 */
export function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      className="fixed inset-0 z-50 flex flex-col bg-background md:hidden"
    >
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <span className="text-base font-semibold tracking-tight">
          {siteConfig.professionalName}
          <span className="font-normal text-muted-foreground"> — {siteConfig.professionalRoleShort}</span>
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar menú"
          className="rounded-full p-2 text-foreground transition-colors hover:bg-muted"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-between px-5 py-8">
        <ul className="flex flex-col gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={onClose}
                className="block rounded-lg px-3 py-4 text-lg font-medium text-foreground transition-colors hover:bg-muted"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <PrimaryButton href={navCta.href} onClick={onClose} className="w-full">
          {navCta.label}
        </PrimaryButton>
      </nav>
    </div>
  );
}
