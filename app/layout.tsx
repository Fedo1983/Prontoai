import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProntoAI",
  description: "Il tuo assistente AI per il lavoro e la vita quotidiana",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
