import { Inter, Marcellus } from "next/font/google";

// Canvas itself is set in Inter. Marcellus belongs to the travel site being edited inside it.
const inter = Inter({ subsets: ["latin"], variable: "--canvas-font", preload: false });
const marcellus = Marcellus({
  subsets: ["latin"],
  weight: "400",
  variable: "--canvas-font-page",
  preload: false,
});

export const fontVariables = `${inter.variable} ${marcellus.variable}`;
