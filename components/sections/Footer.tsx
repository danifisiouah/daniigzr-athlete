import { Instagram, Youtube, Mail, Rss } from 'lucide-react';
import { siteConfig, footerConfig, navLinks } from '@/content/landing';

const socialIcons: Record<string, typeof Instagram> = {
  instagram: Instagram,
  youtube: Youtube,
};

/**
 * Sección 13 — Footer. Enlaces sociales y legales provisionales,
 * claramente marcados en content/landing.ts para sustituir por URLs reales.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="mx-auto max-w-content px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-base font-semibold tracking-tight text-foreground">
              {siteConfig.brandName}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{siteConfig.professionalName}</p>
            <p className="mt-1 text-sm text-muted-foreground">{footerConfig.description}</p>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Navegación</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Redes y contacto</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerConfig.socials.map((social) => {
                const Icon = socialIcons[social.platform] ?? Instagram;
                return (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={footerConfig.newsletter.href}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Rss className="h-4 w-4" aria-hidden="true" />
                  {footerConfig.newsletter.label}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contactEmail}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold text-foreground">Legal</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {footerConfig.legalLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            © {currentYear} {siteConfig.brandName}. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
