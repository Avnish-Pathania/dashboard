import { NextConfig } from 'next';

const configuration: NextConfig = {
  // Configuration options can be placed here
  typescript: {
    // This will suppress TypeScript errors during the build process.
    ignoreBuildErrors: true,
  },
  eslint: {
    // This will prevent ESLint from running during the build.
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default configuration;