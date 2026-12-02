import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  // Keep canonical links in the initial document head.
  htmlLimitedBots: /.*/,
};

export default config;
