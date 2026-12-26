import type { NextConfig } from "next";

const supabaseHostname = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : undefined;

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '5mb',
    },
  },
  images: {
    remotePatterns: supabaseHostname
      ? [{ protocol: 'https', hostname: supabaseHostname, pathname: '/storage/v1/object/public/**' }]
      : [],
    // Supabase Storage serves photos with `Cache-Control: private, no-cache`,
    // so without this Next falls back to its own default floor of 4 hours —
    // meaning every photo on the site gets re-optimized (and re-billed as a
    // Vercel Image Optimization transformation) every 4 hours it's viewed,
    // all month long. Safe to set this far longer: any time a photo is
    // actually replaced, our upload code (board/events/property/campaign/
    // mascots/chapter-eternal) already gives it a brand-new URL, so a stale
    // long-lived cache can never show an outdated photo — only an unchanged
    // one stays cached, which is exactly what should happen.
    minimumCacheTTL: 31536000, // 1 year
  },
};

export default nextConfig;
