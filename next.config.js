/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
await import("./src/env.js");

/** @type {import("next").NextConfig} */
const nextConfig = {
    eslint: {
        // Warning: This allows production builds to successfully complete even if
        // your project has ESLint errors.
        ignoreDuringBuilds: true,
    },
    // Sections removed in the redesign; keep old shared links from hitting a 404.
    async redirects() {
        return ["/resume", "/archived", "/classes", "/projects/:path+"].map((source) => ({
            source,
            destination: "/",
            permanent: false,
        }));
    },
}

export default nextConfig
