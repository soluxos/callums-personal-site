import Script from "next/script";
import { preload } from "react-dom";
import Ending from "@/components/Ending/Ending";
import Nav from "@/components/Nav/Nav";
import NoInputZoom from "@/components/NoInputZoom/NoInputZoom";
import { applyTheme } from "@/components/Theme/theme";
import { describe, SITE } from "@/lib/metadata";
import "./globals.css";

export const metadata = {
  metadataBase: new URL(SITE.url),
  ...describe({}),
};

export default function RootLayout({ children }) {
  // Asked for straight away, rather than once the styles have been read, so the first thing anyone
  // sees is already in the right letters.
  preload("/fonts/Satoshi-Variable.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    // It gets `data-theme` before React arrives.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(${applyTheme})()` }} />
      </head>
      <body>
        <NoInputZoom />
        <Nav />
        {children}
        <Ending />
        <Script src="https://scripts.simpleanalyticscdn.com/latest.js" />
      </body>
    </html>
  );
}
