import type { Metadata } from "next";
import { Cabin_Condensed } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { Toaster } from "@/components/ui/sonner";

const cabinCondensed = Cabin_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cabin-condensed",
});

export const metadata: Metadata = {
  title: "Nikita Kuchma",
  description: "Nikita Kuchma Concept design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cabinCondensed.variable}  antialiased  mx-auto bg-[#0a0a09]`}
      >
        <Header />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
