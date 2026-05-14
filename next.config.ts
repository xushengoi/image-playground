import type { NextConfig } from 'next';

const basePath = '/image2';

const nextConfig: NextConfig = {
    output: 'standalone',
    basePath,
    assetPrefix: basePath,
    env: {
        NEXT_PUBLIC_BASE_PATH: basePath
    },
    allowedDevOrigins: ['host.docker.internal', 'localhost', '127.0.0.1']
};

export default nextConfig;
