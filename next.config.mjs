/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Produce static hosting files only for the deployment build.
  output: process.env.STATIC_EXPORT === "true" ? "export" : undefined,
  trailingSlash: process.env.STATIC_EXPORT === "true",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
    // Disable image optimization proxy so external URLs load directly in all environments
    unoptimized: true,
  },
};

export default nextConfig;
