/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Film posters, for About.
    remotePatterns: [{ protocol: "https", hostname: "a.ltrbxd.com", pathname: "/resized/**" }],
    // Photos get 80, because it's the nearest to what Next asks for by default. Anything with text in it asks
    // for 90, or the letters go fuzzy.
    qualities: [80, 90],
    // Closer together than Next's own, so that a picture is never sent much larger than it's shown.
    deviceSizes: [640, 750, 828, 960, 1080, 1200, 1440, 1600, 1920, 2400, 3840],
    imageSizes: [32, 48, 64, 96, 128, 192, 256, 384, 512],
  },
  experimental: {
    // Morphs a card into the page it opens. Browsers without support just navigate.
    viewTransition: true,
  },
  // Addresses that have been shared before.
  redirects: async () => [
    { source: "/case-studies", destination: "/work", permanent: false },
    { source: "/contact", destination: "/about", permanent: false },
    { source: "/ideas", destination: "/playground", permanent: false },
    { source: "/case-studies/uiscanner", destination: "/case-studies/evenui", permanent: true },
    {
      source: "/case-studies/acquia-unification",
      destination: "/case-studies/acquia-source",
      permanent: true,
    },
  ],
};

export default nextConfig;
