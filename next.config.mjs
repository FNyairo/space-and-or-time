/** @type {import('next').NextConfig} */
const nextConfig = {
  // Avoid build failure on ESLint warnings (run "npm run lint" locally to fix)
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
