import type { Metadata } from "next";
import { Geist, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alok Kumar | Software Developer | Full Stack & AI",
  description:
    "Portfolio of Alok Kumar, a Computer Science student and aspiring Software Developer focused on full-stack web development and AI-powered applications.",
  keywords: [
    "Alok Kumar",
    "Software Developer",
    "Full Stack Web Developer",
    "AI Developer",
    "MERN Stack",
    "Java Developer",
    "Computer Science Student",
    "Babu Banarsi Das University",
    "Lucknow",
  ],
  authors: [{ name: "Alok Kumar" }],
  openGraph: {
    title: "Alok Kumar | Software Developer | Full Stack & AI",
    description:
      "Computer Science Student Building Web & AI-Powered Applications. Hands-on experience with Java, MERN stack, REST APIs, and AI integrations.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-[#10131a] text-[#e1e2ec] font-sans antialiased selection:bg-blue-600/30 selection:text-blue-200 min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
