export const SITE = {
  name: "Callum Harrod",
  title: "Callum Harrod, product designer and design engineer",
  description:
    "I design and build B2B products, mostly tools for building websites. I lead design on Acquia AI and Acquia Source.",
  url: "https://callumharrod.com",
};

/** What a page is called, in the browser and wherever it's shared. `image` is under /images/social. */
export function describe({ title, description, image = "home" }) {
  const url = `/images/social/${image}.jpg`;
  const shared = { title: title ?? SITE.title, description: description ?? SITE.description };
  return {
    title: title ? `${title} - ${SITE.name}` : SITE.title,
    description: shared.description,
    openGraph: {
      ...shared,
      siteName: SITE.name,
      type: "website",
      images: [{ url, width: 1200, height: 630, alt: shared.title }],
    },
    twitter: { ...shared, card: "summary_large_image", images: [url] },
  };
}
