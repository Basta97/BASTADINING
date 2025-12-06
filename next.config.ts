import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
 
    images: {
      remotePatterns: [
        {
          protocol: 'https', // or 'http'
          hostname: 'images.unsplash.com',
        },
      ],
    },
};

export default nextConfig;
