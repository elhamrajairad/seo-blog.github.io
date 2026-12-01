/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/seo-blog',
  assetPrefix: '/seo-blog/',
  images: { unoptimized: true },
  trailingSlash: true,
}

module.exports = nextConfig
