/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion", "@headlessui/react"],
    serverActions: {
      bodySizeLimit: 10 * 1024 * 1024,
    },
  },
};

export default nextConfig;
