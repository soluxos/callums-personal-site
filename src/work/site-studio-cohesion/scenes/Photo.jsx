import Image from "next/image";

const own = name => `/images/work/site-studio-cohesion/${name}.webp`;
const taken = name => `/images/random/${name}`;

// The first is from Site Studio's own demo site. The rest are Callum's.
const SOURCES = {
  ideas: [own("ideas"), "70% 40%"],
  desks: [own("desks"), "50% 60%"],
  terrace: [taken("29.jpg"), "30% 60%"],
  tower: [taken("27.jpg"), "50% 70%"],
  facade: [taken("1.jpg"), "30% 50%"],
  city: [taken("33.jpg"), "50% 60%"],
  brick: [taken("4.jpg"), "60% 50%"],
  rhododendron: [taken("41.JPEG"), "50% 45%"],
  lily: [taken("7.jpg"), "50% 50%"],
  azalea: [taken("39.jpg"), "40% 50%"],
  hollow: [taken("6.jpg"), "50% 40%"],
  cows: [taken("40.jpg"), "50% 70%"],
  marsh: [taken("25.jpg"), "50% 60%"],
  field: [taken("37.jpg"), "50% 50%"],
  lane: [taken("10.jpg"), "60% 60%"],
  sky: [taken("18.jpg"), "50% 50%"],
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
