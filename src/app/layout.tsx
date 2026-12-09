import type { Metadata } from "next";
import { Fredoka, Nunito, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Analytics } from "@vercel/analytics/next";

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kidzee Alipurduar | Little Steps Today. Big Dreams Tomorrow.",
    template: "%s | Kidzee Alipurduar",
  },
  description:
    "Kidzee Alipurduar — Preschool & Early Childhood Education in Alipurduar, West Bengal. Explore programmes, book a campus visit, or submit an admission enquiry.",
  keywords: [
    "Kidzee Alipurduar",
    "Preschool in Alipurduar",
    "Play school in Alipurduar",
    "Nursery admission Alipurduar",
  ],
  openGraph: {
    title: "Kidzee Alipurduar | Little Steps Today. Big Dreams Tomorrow.",
    description:
      "Every child has a wonderful story to tell. Discover a joyful learning environment where curiosity, creativity and confidence grow together.",
    type: "website",
    locale: "en_IN",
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
      className={`${fredoka.variable} ${nunito.variable} ${bengali.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-warm-cream text-dark-text">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
