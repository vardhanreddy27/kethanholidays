/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactStrictMode: true,
  devIndicators: false,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'static.cordonbleu.edu' },
      { protocol: 'https', hostname: 'images.contentstack.io' },
      { protocol: 'https', hostname: 'www.adventuresoverland.com' },
      { protocol: 'https', hostname: 'travelbizmonitor.com' },
      { protocol: 'https', hostname: 'saishishirtours.in' },
      { protocol: 'https', hostname: 'www.geoex.com' },
      { protocol: 'https', hostname: 'c.ndtvimg.com' },
      { protocol: 'https', hostname: 'www.destinations4india.com' },
      { protocol: 'https', hostname: 'www.secret-retreats.com' },
      { protocol: 'https', hostname: 'media.nomadicmatt.com' },
      { protocol: 'https', hostname: 'media.easemytrip.com' },
      { protocol: 'https', hostname: 'tripwis.com' },
      { protocol: 'https', hostname: 'content.r9cdn.net' },
      { protocol: 'https', hostname: 'assets.cntraveller.in' },
      { protocol: 'https', hostname: 'dynamic-media-cdn.tripadvisor.com' },
      { protocol: 'https', hostname: 'tourslangkawi.com' },
      { protocol: 'https', hostname: 'media-cdn.tripadvisor.com' },
      { protocol: 'https', hostname: 'vietnampackagetour.in' },
      { protocol: 'https', hostname: 'scontent.fvga2-3.fna.fbcdn.net' },
      { protocol: 'https', hostname: 'instagram.fvga2-1.fna.fbcdn.net' },
      { protocol: 'https', hostname: 'www.travelescape.in' },
    ],
  },
};

export default nextConfig;
