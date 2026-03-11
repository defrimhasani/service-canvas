import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Service Canvas",
  description:
    "Visual microservice architecture diagramming tool. Design, annotate, and share your service topology.",
  openGraph: {
    title: "Service Canvas",
    description:
      "Visual microservice architecture diagramming tool. Design, annotate, and share your service topology.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Service Canvas",
    description:
      "Visual microservice architecture diagramming tool. Design, annotate, and share your service topology.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
