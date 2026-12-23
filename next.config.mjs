/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Morphs a homepage card into its case study. Browsers without support just navigate.
    viewTransition: true,
  },
  // Addresses that have been shared before.
  redirects: async () => [
    { source: "/case-studies", destination: "/", permanent: false },
    {
      source: "/case-studies/acquia-unification",
      destination: "/case-studies/acquia-source",
      permanent: true,
    },
  ],
};

export default nextConfig;
