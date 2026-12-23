import localFont from "next/font/local";

// Acquia's products are set in Proxima Nova.
const proxima = localFont({
  src: [
    { path: "../../../../public/fonts/proxima-nova/proxima-nova-400.woff2", weight: "400" },
    { path: "../../../../public/fonts/proxima-nova/proxima-nova-500.woff2", weight: "500" },
    { path: "../../../../public/fonts/proxima-nova/proxima-nova-600.woff2", weight: "600" },
    { path: "../../../../public/fonts/proxima-nova/proxima-nova-700.woff2", weight: "700" },
  ],
  variable: "--acquia-font",
  preload: false,
});

export const fontVariables = proxima.variable;
