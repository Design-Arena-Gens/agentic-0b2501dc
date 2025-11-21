import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Text to Speech Agent",
  description: "Advanced text-to-speech application with multiple voices and controls",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
