/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "res.cloudinary.com" },
      { protocol: "https", hostname: "sfile.chatglm.cn" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/treks", destination: "/trips", permanent: true },
      { source: "/treks/:slug", destination: "/trips/:slug", permanent: true },
      { source: "/tour/:slug", destination: "/trips/:slug", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
    ];
  },
};
export default nextConfig;
