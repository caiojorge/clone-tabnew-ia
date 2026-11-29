/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // O CSS é minúsculo: embutido no HTML, evita uma requisição que bloqueia a renderização.
    inlineCss: true,
  },
};

export default nextConfig;
