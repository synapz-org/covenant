import "@/styles/globals.css";

// Vendors
import { ReactLenis } from "lenis/react";
import { ViewTransitions } from "next-view-transitions";

// Components
import Header from "@/components/global/Header/Header";

// Fonts
import localFont from "next/font/local";

// Analytics
import GoogleAnalytics from "@/objects/GoogleAnalytics";

const aeonik = localFont({
  variable: "--font-aeonik",
  display: "swap",
  src: [
    {
      path: "../../styles/fonts/AeonikFono.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../styles/fonts/AeonikFono.woff",
      weight: "400",
      style: "normal",
    },
  ],
});

const montreal = localFont({
  variable: "--font-montreal",
  display: "swap",
  src: [
    {
      path: "../../styles/fonts/PPNeueMontreal.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../styles/fonts/PPNeueMontreal.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../styles/fonts/PPNeueMontreal-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../styles/fonts/PPNeueMontreal-Medium.woff",
      weight: "500",
      style: "normal",
    },
  ],
});

export default async function RootLayout({ children }) {
  const GA_ID = "";

  return (
    <ViewTransitions>
      <html
        lang="en"
        className={`${aeonik.variable} ${montreal.variable} font-base`}
      >
        <body>
          <ReactLenis
            root
            options={{
              lerp: 0.1,
              duration: 1.2,
              smoothTouch: true,
              // orientation: "horizontal",
              // infinite: true,
            }}
          >
            <Header />
            <main className="main relative min-h-[100svh]">{children}</main>

            {/* GA scripts safely injected here */}
            {GA_ID && <GoogleAnalytics id={GA_ID} />}
          </ReactLenis>
        </body>
      </html>
    </ViewTransitions>
  );
}

// Metadata
export const metadata = {
  title: "Covenant",
  description: "One Covenant, Many Orders.",
  authors: [{ name: "Gabriel Veres", url: "https://gabrielveres.com" }],
  creator: "Humanist Studio",
};

export const viewport = {
  themeColor: "#FF3A3A",
};
