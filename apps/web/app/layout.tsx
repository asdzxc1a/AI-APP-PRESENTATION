import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cook Clone",
  description: "Evidence-backed high-fidelity Cook.ai clone shell"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

