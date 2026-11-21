/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        // Source images are capped at ~2000px wide, so skip the 3840 variant
        // to avoid extra on-demand resizes.
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048],
        minimumCacheTTL: 2678400, // 31 days
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'randomuser.me',
            },
        ],
    },
};

export default nextConfig;
