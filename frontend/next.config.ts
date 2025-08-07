import type { NextConfig } from "next"

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL

const nextConfig: NextConfig = {
  async rewrites() {
    if (!baseURL) {
      console.warn(
        "⚠️ NEXT_PUBLIC_API_BASE_URL is not defined — skipping API rewrites."
      )
      return []
    }

    return [
      {
        source: "/api/v1/:path*",
        destination: `${baseURL}/api/v1/:path*`,
      },
    ]
  },
}

export default nextConfig
