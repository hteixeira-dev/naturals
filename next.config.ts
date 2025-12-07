import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: { ignoreDuringBuilds: true },          // pula lint no build
  typescript: { ignoreBuildErrors: false },      // deixe true só se precisar destravar
};

export default nextConfig;
