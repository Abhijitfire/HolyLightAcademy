import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";
import { Analytics } from "@vercel/analytics/next";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const bengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kamakhyaguri Mission High School | Alipurduar (PIN 736202)",
    template: "%s | Kamakhyaguri Mission High School",
  },
  description:
    "Kamakhyaguri Mission High School in Kamakhyaguri, Alipurduar, West Bengal (PIN 736202) — Website, Online Admission Portal & Administration Dashboard.",
  keywords: [
    "Kamakhyaguri Mission High School",
    "School in Kamakhyaguri 736202",
    "Uttar Kamakhyaguri School",
    "Admission in Kamakhyaguri Alipurduar",
  ],
  openGraph: {
    title: "Kamakhyaguri Mission High School | PIN 736202",
    description:
      "Building Bright Futures Through Knowledge, Values and Excellence.",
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
      className={`${jakarta.variable} ${bengali.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-warm-white text-charcoal">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
