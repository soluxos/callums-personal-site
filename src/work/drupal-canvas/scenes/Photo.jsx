import Image from "next/image";

// Callum's own travel photos. The copies in /images/random are small and blocky, so not those.
const SOURCES = {
  sunset: { src: "/images/about/image-8.jpg", position: "50% 62%" },
  drinks: { src: "/images/about/image-7.jpg", position: "50% 42%" },
  marina: { src: "/images/about/image-10.jpg", position: "50% 60%" },
  street: { src: "/images/about/image-2.jpg", position: "70% 50%" },
  boat: { src: "/images/about/image-12.jpg", position: "60% 60%" },
  flowers: { src: "/images/photos/flowers.webp", position: "50% 50%" },
};

/** Fills its (positioned) parent. `width` is roughly how wide it is shown, in CSS pixels. */
export default function Photo({ name, width = 80, priority, ...props }) {
  const { src, position } = SOURCES[name];
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={`${width}px`}
      draggable={false}
      // Thumbnails are tiny; lazy loading would only make them pop in.
      loading={priority || width <= 80 ? "eager" : undefined}
      fetchPriority={priority ? "high" : undefined}
      style={{ objectFit: "cover", objectPosition: position }}
      {...props}
    />
  );
}
