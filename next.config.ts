const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // ⭐ IMPORTANT → Activer Turbopack proprement
  turbopack: {},

  // ⭐ Autoriser next-pwa à fonctionner sur la version Webpack fallback
  experimental: {
    optimizePackageImports: ["next-pwa"],
  },
};

module.exports = withPWA(nextConfig);
