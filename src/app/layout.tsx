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
    default: "Kidzee Alipurduar | Preschool Website & Parent Enquiries",
    template: "%s | Kidzee Alipurduar",
  },
  description:
    "Kidzee Alipurduar — Preschool website, Playgroup to Senior KG admissions, and parent enquiry portal in Alipurduar, West Bengal.",
  keywords: [
    "Kidzee Alipurduar",
    "Preschool in Alipurduar",
    "Play school in Alipurduar",
    "Nursery admission Alipurduar",
  ],
  openGraph: {
    title: "Kidzee Alipurduar | Preschool & Parent Enquiries",
    description:
      "Nurturing Happy, Curious & Confident Young Learners.",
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
