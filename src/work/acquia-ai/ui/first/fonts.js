import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--agent-font", preload: false });

export const fontVariables = inter.variable;
