import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: "Veloce Moto | Stealth Cyber-Punk Cafe Racer",
  description: "Experience raw power and retro soul with our premium stealth-black Neo-Retro Motorcycle. Book a test ride today.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.variable} font-sans bg-matte-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
