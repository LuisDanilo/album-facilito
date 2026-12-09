/** @type {import('next').NextConfig} */
const path = require('path');

const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    resolveAlias: {
      "@": path.join(__dirname, "src"),
    },
  },
};

module.exports = nextConfig;
