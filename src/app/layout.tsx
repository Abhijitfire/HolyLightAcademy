import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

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
    default: "The Holy Light Academy | Balapara, New Cooch Behar",
    template: "%s | The Holy Light Academy",
  },
  description:
    "The Holy Light Academy in Balapara, New Cooch Behar, West Bengal — Private unaided co-educational school (Classes I–VIII) in English and Bengali medium.",
  keywords: [
    "The Holy Light Academy Cooch Behar",
    "School in Balapara Cooch Behar",
    "Admission in Cooch Behar",
    "Schools near Balapara",
    "Primary school in Cooch Behar",
  ],
  openGraph: {
    title: "The Holy Light Academy | Balapara, New Cooch Behar",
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
      </body>
    </html>
  );
}
