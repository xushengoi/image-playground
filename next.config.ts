import type { NextConfig } from 'next';

// 默认无 basePath，方便直接部署到根域名（例如 Vercel、本地开发）。
// 如果需要把服务挂到反向代理的子路径下（例如 https://your-domain/image2），
// 在构建/启动时设置环境变量 NEXT_PUBLIC_BASE_PATH=/image2 即可。
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
    output: 'standalone',
    ...(basePath ? { basePath, assetPrefix: basePath } : {}),
    env: {
        NEXT_PUBLIC_BASE_PATH: basePath
    },
    allowedDevOrigins: ['host.docker.internal', 'localhost', '127.0.0.1']
};

export default nextConfig;
