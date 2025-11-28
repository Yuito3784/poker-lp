import type { Metadata } from "next";
import { Cinzel, Noto_Sans_JP, Shippori_Mincho } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

const mincho = Shippori_Mincho({
  weight: ["400", "500", "800"],
  subsets: ["latin"],
  variable: "--font-mincho",
  display: "swap",
});

const notoSans = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Official Poker Project | Authentic Luxury",
  description: "大阪に生まれる、大人のための新しいポーカー空間。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${cinzel.variable} ${mincho.variable} ${notoSans.variable} bg-rich-black text-gray-200 antialiased selection:bg-gold-main selection:text-black`}
      >
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
