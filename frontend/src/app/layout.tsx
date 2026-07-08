import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "EchoRAG AI - Hugging Face Chat",
  description: "An elegant, responsive AI Text & Voice Chatbot inspired by Hugging Face Chat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full">
      <body className={`${inter.variable} font-sans bg-zinc-950 text-white h-full antialiased`}>
        {children}
      </body>
    </html>
  );
}
