/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // Prevents double R3F canvas mount in dev
  transpilePackages: ['three'],
};

export default nextConfig;

