/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.clerk.com", // صور Clerk
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // إذا كنت تستخدم أي صور تجريبية أخرى
      },
      // أضف نطاق Convex للتخزين إذا كنت تستخدمه (مثلاً: your-app-name.convex.cloud)
    ],
  },
};

module.exports = nextConfig;