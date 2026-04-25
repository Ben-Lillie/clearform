import { Inter } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://clearform.gemmy.cloud";
const description =
  "Upload or photograph any government form and get a step-by-step plain-language guide in 12+ languages. Built for immigrants, elderly people, and anyone who finds bureaucratic forms confusing. Powered by Gemini AI.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ClearForm — Understand any form, in your language",
    template: "%s · ClearForm",
  },
  description,
  applicationName: "ClearForm",
  keywords: [
    "government forms",
    "form helper",
    "immigration forms",
    "translate forms",
    "plain language",
    "AI form assistant",
    "Gemini",
    "multilingual",
  ],
  authors: [{ name: "ClearForm" }],
  creator: "ClearForm",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "ClearForm",
    title: "ClearForm — Understand any form, in your language",
    description,
    url: siteUrl,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "ClearForm — Understand any form, in your language",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  category: "productivity",
};

export const viewport = {
  themeColor: "#4f46e5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-gray-50 text-gray-900`}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
