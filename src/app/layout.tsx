import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const figtree = Figtree({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bensalem Research Corporation",
  description: "Bensalem Research Corporation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("h-full overflow-hidden antialiased font-sans", figtree.variable)}>
      <body className="min-h-full overflow-hidden flex flex-col">{children}</body>
    </html>
  );
}
