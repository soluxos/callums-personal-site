import localFont from "next/font/local";

// Site Studio is set in Roboto.
const roboto = localFont({
  src: [
    { path: "../../../../public/fonts/roboto/roboto-400.woff2", weight: "400" },
    { path: "../../../../public/fonts/roboto/roboto-500.woff2", weight: "500" },
    { path: "../../../../public/fonts/roboto/roboto-700.woff2", weight: "700" },
  ],
  variable: "--studio-font",
  preload: false,
});

export const fontVariables = roboto.variable;
