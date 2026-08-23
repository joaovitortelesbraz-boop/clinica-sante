import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  devIndicators: false,
  images: {
    // Export estático não tem servidor de imagens do Next — imagens remotas
    // (Unsplash/Pexels) são servidas como estão, sem otimização on-the-fly.
    unoptimized: true,
  },
};

export default nextConfig;
