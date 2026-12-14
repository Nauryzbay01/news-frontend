import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Новости",
  description: "Новостной сайт",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
