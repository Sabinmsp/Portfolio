/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cdn.jsdelivr.net', 'placehold.co', 'i.imgur.com'],
  },
}

module.exports = nextConfig