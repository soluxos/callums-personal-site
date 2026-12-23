import { Bebas_Neue, Playfair_Display } from "next/font/google";
import localFont from "next/font/local";

// The site's own two faces, then two for the covers.
const mondwest = localFont({
  src: "../../../../public/fonts/ppmondwest-regular-webfont.woff2",
  variable: "--tale-serif",
  preload: false,
});
const departure = localFont({
  src: "../../../../public/fonts/DepartureMono-Regular.woff2",
  variable: "--tale-mono",
  preload: false,
});
const bebas = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--cover-tall",
  preload: false,
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["800"],
  style: ["normal", "italic"],
  variable: "--cover-serif",
  preload: false,
});

export const fontVariables = [mondwest, departure, bebas, playfair].map(f => f.variable).join(" ");
