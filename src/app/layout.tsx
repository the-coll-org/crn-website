import type { Metadata } from "next";
import { Roboto, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Collective Relief Network — اعثر على المساعدة",
  description:
    "A neutral coordination layer that helps humanitarian actors, municipalities and communities align efforts during crises in Lebanon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${roboto.variable} ${notoSansArabic.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
