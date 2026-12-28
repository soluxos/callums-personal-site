import {
  Bricolage_Grotesque,
  Figtree,
  Instrument_Sans,
  Rubik,
  Young_Serif,
} from "next/font/google";

// Each belongs to a site made in Site Studio, never to the product itself. Rubik is Inspace's, the
// demo site that ships with it. The others are invented for these scenes.
const rubik = Rubik({ subsets: ["latin"], variable: "--inspace-font", preload: false });
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--northfold-font",
  preload: false,
});
const young = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--nursery-font",
  preload: false,
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--farm-font",
  preload: false,
});
const figtree = Figtree({ subsets: ["latin"], variable: "--wrenfield-font", preload: false });

export const inspaceFont = rubik.variable;
export const prospectFonts = `${instrument.variable} ${young.variable} ${bricolage.variable}`;
export const wrenfieldFont = figtree.variable;
