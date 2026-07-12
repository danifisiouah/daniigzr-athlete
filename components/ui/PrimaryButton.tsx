import Link from 'next/link';
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  className?: string;
}

/**
 * Botón principal de la web (acción de máxima prioridad, ej. "Solicitar una plaza").
 * Si recibe `href`, se renderiza como enlace real (mejor accesibilidad y SEO);
 * si no, como <button> real para acciones sin navegación (ej. envío de formulario).
 */
export function PrimaryButton({ children, href, className = '', ...props }: PrimaryButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground shadow-subtle transition-all duration-200 hover:bg-accent/90 hover:shadow-elevated active:scale-[0.98] ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
