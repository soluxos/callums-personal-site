import localFont from "next/font/local";

// EvenUI is set in Satoshi, which this site already loads, and JetBrains Mono for values and code.
// Inter belongs to Halcyon, the site being checked, and to EvenUI's own early builds.
const mono = localFont({
  src: "../../../../public/fonts/jetbrains-mono/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--evenui-font-mono",
  preload: false,
});
const inter = localFont({
  src: "../../../../public/fonts/inter/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--evenui-font-page",
  preload: false,
});

export const fontVariables = `${mono.variable} ${inter.variable}`;
