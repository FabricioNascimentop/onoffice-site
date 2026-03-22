/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  sassOptions: {
    // Torna os arquivos de variáveis acessíveis globalmente
    // (opcional — os componentes importam os colors via @use)
    includePaths: ['styles'],
  },
};

module.exports = nextConfig;
