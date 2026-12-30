import type { Metadata } from "next";
import { Merriweather, Plus_Jakarta_Sans } from "next/font/google";
import "aos/dist/aos.css";
import "./globals.css";
import { AOSInit } from "./components/AOSInit";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "CamiLingual | English and Spanish Tutoring for All Ages",
  description:
    "Private and group English and Spanish tutoring for all ages, CEFR levels A1–C2, plus staff language training for professionals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${merriweather.variable} scroll-smooth antialiased`}
    >
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <AOSInit />
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
