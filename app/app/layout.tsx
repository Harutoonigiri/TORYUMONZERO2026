import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IR学習システム | ビジネスモデル解説",
  description: "企業のIR情報をAIで解説し、ビジネスモデルを深く学べるシステム",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
