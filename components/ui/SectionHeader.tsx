interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  titleAs?: 'h2' | 'h3';
  id?: string;
}

/**
 * Cabecera reutilizable para cada sección: etiqueta superior + título + texto
 * introductorio opcional. Garantiza una jerarquía tipográfica consistente
 * (un único H1 en el hero; el resto de secciones usan H2).
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  titleAs = 'h2',
  id,
}: SectionHeaderProps) {
  const Title = titleAs;
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
      )}
      <Title id={id} className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </Title>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
