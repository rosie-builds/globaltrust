/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/globaltrust',
  assetPrefix: '/globaltrust',
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};
export default nextConfig;
