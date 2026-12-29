/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
    ],
  },
  // Keeps `next dev` from adding an AGENTS.md file to the repo (with agentUpgrade below).
  agentRules: false,
  transpilePackages: ["three"],
  experimental: {
    agentUpgrade: false,
    optimizePackageImports: ["lucide-react", "motion"],
  },
};

export default nextConfig;
