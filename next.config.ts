import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Static export, same as the previous site.
  // Remove this line if you want to deploy with server features.
  output: "export",
  images: { unoptimized: true },
}

export default nextConfig
