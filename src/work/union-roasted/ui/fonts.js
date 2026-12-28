import { Afacad, Francois_One, La_Belle_Aurore, Libre_Bodoni } from "next/font/google";

// The closest open fonts to the ones on Union's site: Afacad for Brown, Francois One for the names
// of coffees, Libre Bodoni for "Notes of" and La Belle Aurore for the handwritten scores.
const body = Afacad({ subsets: ["latin"], variable: "--union-body", preload: false });
const name = Francois_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--union-name",
  preload: false,
});
const notes = Libre_Bodoni({
  subsets: ["latin"],
  style: "italic",
  variable: "--union-notes",
  preload: false,
});
const score = La_Belle_Aurore({
  subsets: ["latin"],
  weight: "400",
  variable: "--union-score",
  preload: false,
});

export const fontVariables = [body, name, notes, score].map(font => font.variable).join(" ");
