import Image from "next/image";

const own = name => `/images/work/site-studio-cohesion/${name}.webp`;
const taken = name => `/images/photos/${name}.webp`;

// Two are from Site Studio's own demo site. The rest are Callum's.
const SOURCES = {
  ideas: [own("ideas"), "70% 40%"],
  blinds: ["/images/about/image-1.jpg", "50% 50%"],
  desks: [own("desks"), "50% 60%"],
  terrace: [taken("terrace"), "30% 60%"],
  tower: [taken("tower"), "50% 70%"],
  facade: [taken("facade"), "30% 50%"],
  city: [taken("city"), "50% 60%"],
  brick: [taken("brick"), "60% 50%"],
  rhododendron: ["/images/about/image-4.jpg", "50% 45%"],
  lily: [taken("lily"), "50% 50%"],
  azalea: [taken("azalea"), "40% 50%"],
  hollow: [taken("hollow"), "50% 40%"],
  cows: [taken("cows"), "50% 70%"],
  marsh: [taken("marsh"), "50% 60%"],
  field: [taken("field"), "50% 50%"],
  lane: [taken("lane"), "60% 60%"],
  sky: [taken("sky"), "50% 50%"],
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
