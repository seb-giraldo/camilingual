import type { Metadata } from "next";
import { Merriweather, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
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

// Only the glyphs listed here are downloaded. Keep the list alphabetical and add to it when using a new icon.
const iconNames = [
  "arrow_back",
  "arrow_forward",
  "assignment_turned_in",
  "auto_stories",
  "business_center",
  "calendar_month",
  "calendar_today",
  "call",
  "check",
  "check_circle",
  "expand_more",
  "format_quote",
  "forum",
  "groups",
  "language",
  "location_on",
  "lock",
  "mail",
  "map",
  "menu_book",
  "person",
  "person_pin",
  "phone",
  "phone_in_talk",
  "psychology",
  "public",
  "recommend",
  "record_voice_over",
  "schedule",
  "school",
  "send",
  "star",
  "stars",
  "translate",
  "tune",
  "verified",
  "videocam",
  "workspace_premium",
].join(",");

const iconFontHref = `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=${iconNames}&display=block`;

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
      <head>
        <link rel="stylesheet" href={iconFontHref} />
      </head>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
