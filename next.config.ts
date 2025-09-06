import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  images: {
    domains: [
      'img.jamesedition.com',
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.jamesedition.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
//export default nextConfig;
