import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  images: { remotePatterns: [{ protocol: "https", hostname: "avatars.githubusercontent.com" }] }
};
export default config;
