import { Inter } from "next/font/google";
import { AuthProvider } from "@/context/AuthContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: "ClearForm — Understand Any Form, In Your Language",
  description:
    "Upload or photograph any government form and get a plain-language guide in your language. Powered by Gemini AI.",
  openGraph: {
    title: "ClearForm — Understand Any Form, In Your Language",
    description:
      "Upload or photograph any government form and get a plain-language guide in your language.",
    type: "website",
  },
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
