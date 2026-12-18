import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  /** Hasil build berupa berkas statis murni di folder `out/`. */
  output: "export",
};

export default nextConfig;
