import type { Metadata } from "next";
import { Orbitron, Outfit, Space_Mono } from "next/font/google";
import "./globals.css";

// Aggressive, futuristic font for massive headings & logos
const orbitron = Orbitron({ 
  subsets: ["latin"],
  variable: "--font-orbitron",
});

// Ultra-clean, modern geometric font for readable UI text
const outfit = Outfit({ 
  subsets: ["latin"],
  variable: "--font-outfit",
});

// Deep space hacker font for terminal and databanks
const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "CEPHEUS 2026 | Atria Institute of Technology",
  description: "Elevate your skills to the cosmos at the ultimate space-themed hackathon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* Apply the variables to the body */}
      <body className={`${orbitron.variable} ${outfit.variable} ${spaceMono.variable} font-sans bg-[#0a001a] text-white overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}