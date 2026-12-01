/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/seo-blog.github.io',
  assetPrefix: '/seo-blog.github.io/',
  images: { unoptimized: true },
  trailingSlash: true,
}

module.exports = nextConfig
