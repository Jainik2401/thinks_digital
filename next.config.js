/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",      // `npm run build` writes a static site to out/
  trailingSlash: true,   // pages become folder/index.html, which any host serves
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
