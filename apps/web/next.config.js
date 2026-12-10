/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.resolve.alias["@"] = path.resolve(__dirname, "src");
    return config;
  },
  // Turbopack compatibility for "@" alias
  turbopack: {
    resolveAlias: {
      "@": path.join(__dirname, "src"),
    },
  },
};

module.exports = nextConfig;
