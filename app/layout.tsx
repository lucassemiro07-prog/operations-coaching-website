import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Operations Leadership Coaching",
  description:
    "Independent interview, resume, and career coaching for operations professionals."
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
