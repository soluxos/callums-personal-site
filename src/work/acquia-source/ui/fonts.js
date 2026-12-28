import localFont from "next/font/local";

// Source is set in Proxima Nova throughout.
const proxima = localFont({
  src: [
    { path: "../../../../public/fonts/proxima-nova/proxima-nova-400.woff2", weight: "400" },
    { path: "../../../../public/fonts/proxima-nova/proxima-nova-500.woff2", weight: "500" },
    { path: "../../../../public/fonts/proxima-nova/proxima-nova-600.woff2", weight: "600" },
    { path: "../../../../public/fonts/proxima-nova/proxima-nova-700.woff2", weight: "700" },
  ],
  variable: "--source-font",
  preload: false,
});

export const fontVariables = proxima.variable;
