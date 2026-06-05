import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import "./globals.css";

const pixelFont = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pixel",
});

export const metadata: Metadata = {
  title: "Flash's Dictionary",
  description: "Flash의 취미사전 — Flash가 좋아하는 것들을 모아놓은 나만의 비밀기지!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className={pixelFont.variable}>
      <body className="bg-white text-gray-800 min-h-screen">
        {children}
      </body>
    </html>
  );
}
