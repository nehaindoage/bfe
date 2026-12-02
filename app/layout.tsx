import type { Metadata } from "next";
import { SiteChrome } from "../components/SiteProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beyond Forever Earth - Luxury Travel Planners",
  description:
    "Bespoke luxury journeys, designed around you. Private luxury travel planned by dedicated travel specialists.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href="https://fonts.googleapis.com/css2?family=Arima:wght@100..700&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&family=DM+Serif+Display:ital@0;1&family=DM+Serif+Text:ital@0;1&family=GFS+Didot&family=Libre+Baskerville:ital,wght@0,400..700;1,400..700&family=Montserrat:ital,wght@0,100..900;1,100..900&family=Open+Sans:ital,wght@0,300..800;1,300..800&family=Outfit:wght@100..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&family=Quicksand:wght@300..700&display=swap" rel="stylesheet"/>
      </head>
      <body className="min-h-screen flex flex-col bg-[#faf8f5] text-stone-800 font-sans selection:bg-[#c59b67]/25 selection:text-[#081726]">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
