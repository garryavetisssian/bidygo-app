import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bidygo — Smart shopping",
  description: "Don't pay the tag. Offer your price.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
