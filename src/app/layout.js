import Script from "next/script";
import Nav from "@/components/Nav/Nav";
import NoInputZoom from "@/components/NoInputZoom/NoInputZoom";
import "./globals.css";

export const metadata = {
  title: "Callum Harrod - Personal Site",
  description: "My little nook on the internet. I also make things.",
  openGraph: {
    title: "Callum Harrod - Personal Site",
    description: "My little nook on the internet. I also make things.",
    url: "https://callumharrod.com",
    type: "website",
    images: [
      {
        url: "https://callumharrod.com/images/social-thumb.png",
        width: 1200,
        height: 630,
        alt: "Callum Harrod - Personal Site",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Callum Harrod - Personal Site",
    description: "My little nook on the internet. I also make things.",
    images: ["https://callumharrod.com/images/social-thumb.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NoInputZoom />
        <Nav />
        {children}
        <Script src="https://scripts.simpleanalyticscdn.com/latest.js" />
      </body>
    </html>
  );
}
