/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/test',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=11'
          },
          {
            key: 'Cache-Control-Config',
            value: 'public, max-age=10'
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
