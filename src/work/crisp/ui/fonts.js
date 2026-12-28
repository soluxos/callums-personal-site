import localFont from "next/font/local";

const inter = localFont({
  src: "../../../../public/fonts/inter/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--crisp-font",
  preload: false,
});

export const fontVariables = inter.variable;
