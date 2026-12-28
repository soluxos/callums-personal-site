/** @type {import('next').NextConfig} */
const nextConfig = {
  // The only quality there is, so every picture gets it. Left out, Next quietly uses 75.
  images: { qualities: [90] },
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
