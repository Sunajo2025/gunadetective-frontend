import type { Metadata } from "next";
import { Poppins, Raleway } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const raleway = Raleway({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Guna Detective", template: "%s | Guna Detective" },
  description: "Guna’s Hawkeye provides confidential private investigation services in Tamil Nadu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${raleway.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <div id="top" tabIndex={-1} />
        <Header />
        {children}
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
