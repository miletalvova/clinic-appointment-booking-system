/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static0.colliderimages.com",
      },
    ],
  },
};

export default nextConfig;
