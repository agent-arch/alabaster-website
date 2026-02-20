import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alabaster Store — Handgemaakte Alabaster Kaarsenhouders uit Egypte",
  description:
    "Ontdek de warme gloed van handgemaakte alabaster kaarsenhouders. Elk stuk uniek, gehouwen uit eeuwenoude Egyptische steen. Luxe home interior.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className="scroll-smooth">
      <body
        className={`${cormorant.variable} ${dmSans.variable} font-sans antialiased bg-[#FDFBF8] text-[#3A2E28]`}
      >
        {children}
      </body>
    </html>
  );
}
