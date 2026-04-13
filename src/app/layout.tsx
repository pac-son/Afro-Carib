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
        <body className="min-h-screen selection:bg-primary selection:text-white">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}