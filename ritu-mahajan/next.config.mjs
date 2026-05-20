/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',        // Sabhi external images allow (development ke liye)
      },
    ],
  },
  experimental: {
    cacheComponents: true,     // Next.js 16 mein PPR ke liye yeh use karo
  },
};

export default nextConfig;