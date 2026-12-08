import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The old option D is now option C. Keeps links already sent out working.
  async redirects() {
    return [{ source: "/option-d", destination: "/option-c", permanent: false }];
  },
};

export default nextConfig;
