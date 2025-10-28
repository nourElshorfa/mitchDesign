import type { NextConfig } from "next";

const nextConfig: NextConfig = {

  reactCompiler: true,
  images: {
    domains: [ "task.woosonicpwa.com", "res.cloudinary.com" ,  "picsum.photos"],
  },
};

export default nextConfig;
