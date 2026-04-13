import type { Metadata } from "next";
import { Epilogue, Manrope } from "next/font/google";
import { ClerkProvider } from '@clerk/nextjs';
import "./globals.css";

const epilogue = Epilogue({ 
  subsets: ["latin"],
  variable: "--font-epilogue",
  display: "swap",
});

const manrope = Manrope({ 
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Modern Hearth | Curated Heritage Grains & Spices",
  description: "Connecting the diaspora through ethically sourced ingredients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${epilogue.variable} ${manrope.variable}`}>
        <head>
          {/* Direct link ensures icons load before the page renders */}
          <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0" rel="stylesheet" />
        </head>
        <body className="min-h-screen selection:bg-primary selection:text-white">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}