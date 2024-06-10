import { withContentlayer } from 'next-contentlayer';

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    redirects: () => [
        {
            source: '/circle-trek/taiwan/daily',
            destination: '/circle-trek/taiwan',
            permanent: true,
        },
    ]
};

export default withContentlayer(nextConfig);
