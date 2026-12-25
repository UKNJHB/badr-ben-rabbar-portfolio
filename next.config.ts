import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: [
    "*.run.app",
    "ais-dev-tpgi3v66rkimbnq54vbzy7-217864330110.europe-west3.run.app",
    "ais-pre-tpgi3v66rkimbnq54vbzy7-217864330110.europe-west3.run.app",
  ],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
