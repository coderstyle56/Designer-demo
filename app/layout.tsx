import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dahleez Exhibitions — North India's Biggest Exhibition Brand",
  description: "150+ exhibitions, 400+ daily enquiries. Book your stall today.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
