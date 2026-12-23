import Image from "next/image";

// Callum's own photos, on the pages being checked.
const SOURCES = {
  cows: ["/images/photos/cows.webp", "47% 60%"],
  field: ["/images/photos/field.webp", "50% 50%"],
  azaleas: ["/images/photos/azalea.webp", "40% 50%"],
  lane: ["/images/photos/lane.webp", "40% 50%"],
  marsh: ["/images/photos/marsh.webp", "60% 50%"],
  sky: ["/images/photos/sky.webp", "75% 40%"],
  hollow: ["/images/photos/hollow.webp", "50% 50%"],
  rhododendron: ["/images/about/image-4.jpg", "56% 60%"],
  sunset: ["/images/about/image-8.jpg", "40% 60%"],
  marina: ["/images/about/image-10.jpg", "40% 60%"],
  lily: ["/images/photos/lily.webp", "46% 50%"],
  azalea: ["/images/photos/flowers.webp", "55% 50%"],
  spritz: ["/images/about/image-11.jpg", "60% 40%"],
  drinks: ["/images/about/image-6.jpg", "50% 60%"],
  boat: ["/images/about/image-12.jpg", "60% 60%"],
  street: ["/images/photos/square.webp", "50% 50%"],
  cat: ["/images/about/image-5.jpg", "46% 50%"],
};

/** Fills its (positioned) parent. `width` is roughly how wide it is shown, in CSS pixels. */
export default function Photo({ name, width = 80, position }) {
  const [src, focus] = SOURCES[name];
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={`${width}px`}
      draggable={false}
      loading="eager"
      style={{ objectFit: "cover", objectPosition: position ?? focus }}
    />
  );
}
