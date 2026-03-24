import type { Metadata } from "next";
import { Heebo, Space_Mono } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Night Out - אפליקציית בילוי ישראלית",
  description: "Happy Hour, מסעדות, אירועים, מסלולי בילוי ומבצעים",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${spaceMono.variable}`}>
      <body className="font-[family-name:var(--font-heebo)] bg-nightbg text-nightlight antialiased">
        {children}
      </body>
    </html>
  );
}
