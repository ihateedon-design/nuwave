/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  assetPrefix: './',
  basePath: '',
  
  // Performance optimizations
  experimental: {
    optimizePackageImports: ['three', '@monaco-editor/react']
  },
  
  // Webpack optimizations for mobile
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            chunks: 'all',
            priority: 1
          }
        }
      };
    }
    return config;
  }
}

module.exports = nextConfig