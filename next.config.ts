import type { NextConfig } from 'next';

// 服务器发版
// const basePath = '/image2';
// const nextConfig: NextConfig = {
//     output: 'standalone',
//     basePath,
//     assetPrefix: basePath,
//     env: {
//         NEXT_PUBLIC_BASE_PATH: basePath
//     },
//     allowedDevOrigins: ['host.docker.internal', 'localhost', '127.0.0.1']
// };
// 本地调试
const nextConfig: NextConfig = {
    output: 'standalone',
    // basePath,
    // assetPrefix: basePath,
    // env: {
    //     NEXT_PUBLIC_BASE_PATH: basePath
    // },
    allowedDevOrigins: ['host.docker.internal', 'localhost', '127.0.0.1']
};

export default nextConfig;
