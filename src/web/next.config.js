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
    domains: ['stagingcdn.muaban.net']
  },
  experimental: {
    scrollRestoration: true
  },
  compiler: {
    styledComponents: true
  }
};

module.exports = nextConfig;
