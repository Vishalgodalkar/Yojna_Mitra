import type { Metadata, Viewport } from "next";
import { Public_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const publicSans = Public_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AgriScheme – Empowering Farmers",
  description:
    "Discover government agricultural schemes, market prices, crop recommendations and more.",
  manifest: "/manifest.json",
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#154212",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${publicSans.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased font-sans">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: "12px",
              fontFamily: "Public Sans, sans-serif",
              fontSize: "14px",
            },
            success: { iconTheme: { primary: "#154212", secondary: "#fff" } },
            error: { iconTheme: { primary: "#ba1a1a", secondary: "#fff" } },
          }}
        />
      </body>
    </html>
  );
}
