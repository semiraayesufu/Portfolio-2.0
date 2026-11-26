/** Static export: `npm run build` writes a plain site to /out for GitHub Pages or Vercel. */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
