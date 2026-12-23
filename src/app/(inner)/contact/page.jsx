import Image from "next/image";
import Link from "next/link";

export default function Home() {
  // Example usage
  const imageArray = [
    { src: "/images/hero-3.png", alt: "Image 1" },
    { src: "/images/hero-2.png", alt: "Image 2" },
    { src: "/images/hero.png", alt: "Image 3" },
  ];

  return (
    <>
      <div className="flex items-center justify-center gap-2 width-full h-[100vh]">
        <p className="text-[#626262] text-[12px] mb-4 uppercase">
          I&rsquo;m sorry, this page is yet to be built, but I&rsquo;ll be done soon. Check back
          later!
        </p>
      </div>
    </>
  );
}
