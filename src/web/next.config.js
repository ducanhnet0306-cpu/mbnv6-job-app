/** @type {import('next').NextConfig} */
const nextConfig = {
  generateBuildId: async () => {
    return `${Date.now()}`;
  },
  expireTime: 604800,
  staticPageGenerationTimeout: 120,
  async headers() {
    return [
      {
        source: '/:folder(icons|images|logo)/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, s-maxage=31536000'
          }
        ]
      }
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.muaban.net',
        pathname: '/**'
      },
      {
        protocol: 'http',
        hostname: '**.muaban.net',
        pathname: '/**'
      }
    ],
    deviceSizes: [800, 1024],
    formats: ['image/webp']
  },
  experimental: {
    scrollRestoration: true
  },
  compiler: {
    styledComponents: true
  }
};
module.exports = nextConfig;
