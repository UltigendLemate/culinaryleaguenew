import type { Metadata } from "next";
import { Anton, Fraunces, Archivo } from "next/font/google";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-fraunces",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Culinary League 2026 — The Battle of Besan",
  description:
    "8 teams. 3 rounds. 1 champion. India's home-chef championship returns — 8 August 2026, India Expo Centre & Mart, Greater Noida. Presented by Agropure at IHE Expo 2026.",
  keywords: [
    "culinary league",
    "battle of besan",
    "cooking competition",
    "home chef",
    "IHE Expo",
    "Agropure",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#FAF4E8" />
      </head>
      <body
        className={`${anton.variable} ${fraunces.variable} ${archivo.variable} bg-paper text-ink font-archivo antialiased`}
      >
        {children}
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
