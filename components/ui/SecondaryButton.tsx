import Link from 'next/link';
import { ButtonHTMLAttributes, ReactNode } from 'react';

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  href?: string;
  className?: string;
}

/**
 * Botón secundario: misma jerarquía visual en toda la web para acciones de
 * apoyo (ej. "Descubrir cómo funciona").
 */
export function SecondaryButton({ children, href, className = '', ...props }: SecondaryButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full border border-border bg-transparent px-6 py-3.5 text-sm font-semibold text-foreground transition-all duration-200 hover:border-foreground/30 hover:bg-muted active:scale-[0.98] ${className}`;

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
