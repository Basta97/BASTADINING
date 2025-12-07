import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ... other configurations

  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'http',
        hostname: 'example.com',
      },
      // 👇 ADD THIS ENTRY TO ALLOW PEXELS IMAGES
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        // Optional: you can also specify the port and pathname if needed,
        // but for general use with Pexels, this should be enough.
      },
    ],
  },
};

export default nextConfig;