import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono, Poppins } from 'next/font/google';
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-grotesk',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '700'],
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['100', '200', '300', '400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "NATZAK — 3D Websites",
  description: "We build the internet in 3D. Neuropsychology-driven design. Zero subscriptions. Built to scale.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${spaceMono.variable} ${poppins.variable}`}>
      <body className="antialiased bg-black text-white font-sans">{children}</body>
    </html>
  );
}
