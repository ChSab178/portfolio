import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hammad Asghar — Full-Stack Web & Flutter Developer",
  description:
    "Hammad Asghar builds responsive websites with React and Next.js, and mobile apps with Flutter. Based in Pakistan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
