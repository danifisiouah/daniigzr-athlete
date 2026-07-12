/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Todas las imágenes actuales son placeholders locales en /public.
    // Si en el futuro se sirven imágenes remotas (ej. CDN propio), añadir aquí el dominio:
    // remotePatterns: [{ protocol: 'https', hostname: 'ejemplo.com' }],
    formats: ['image/avif', 'image/webp'],
  },
  eslint: {
    dirs: ['app', 'components', 'content', 'lib', 'hooks'],
  },
};

export default nextConfig;
