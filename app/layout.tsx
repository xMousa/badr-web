import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

export const metadata: Metadata = {
  title: "أكاديمية بدر التخصصي | التدريب والتأهيل المهني",
  description: "أكاديمية بدر التخصصي للتدريب والتأهيل المهني - تحت إشراف د. محمود صبحي. متخصصون في تأهيل مساعدي الخدمات الصحية والمعاونين الصحيين.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} font-sans antialiased bg-white text-zinc-900`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}


