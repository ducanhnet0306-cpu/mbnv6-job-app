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
    domains: ['cloud.muaban.net', 'stagingcdn.muaban.net', 'dev.muaban.net'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.muaban.net'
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
