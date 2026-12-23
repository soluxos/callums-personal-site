import Image from "next/image";

// Callum's own travel photos.
const SOURCES = {
  sunset: { src: "/images/random/44.JPEG", position: "50% 62%" },
  drinks: { src: "/images/random/23.JPEG", position: "50% 42%" },
  marina: { src: "/images/random/17.JPEG", position: "50% 60%" },
  street: { src: "/images/random/8.JPEG", position: "70% 50%" },
  boat: { src: "/images/random/21.JPEG", position: "60% 60%" },
  flowers: { src: "/images/random/32.jpg", position: "50% 50%" },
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
