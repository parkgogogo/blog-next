import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/*": ["./src/lib/vendor/onig.wasm", "./src/content/**/*"],
  },
  async redirects() {
    return [
      { source: "/blog", destination: "/", permanent: true },
      {
        source: "/links",
        destination: "/?utm_source=x&utm_medium=profile",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
