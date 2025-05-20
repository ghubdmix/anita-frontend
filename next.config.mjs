/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [new URL("http://127.0.0.1:1337/uploads/**")],
  },
};

export default nextConfig;
