import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vaidehi Salim | Electrical & Computer Engineering Student",
  description: "Personal portfolio of Vaidehi Salim, an ECE student at MBCET. Building intelligent embedded systems, AI-powered applications, TinyML systems, and IoT solutions.",
  keywords: ["Vaidehi Salim", "Electrical Engineering", "Computer Engineering", "TinyML", "Embedded AI", "ESP32", "Arduino", "AIoT", "Software Developer"],
  authors: [{ name: "Vaidehi Salim" }],
  openGraph: {
    title: "Vaidehi Salim | Electrical & Computer Engineering Student",
    description: "Personal portfolio of Vaidehi Salim, an ECE student at MBCET. Building intelligent embedded systems, AI-powered applications, TinyML systems, and IoT solutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vaidehi Salim | Electrical & Computer Engineering Student",
    description: "Personal portfolio of Vaidehi Salim, an ECE student at MBCET. Building intelligent embedded systems, AI-powered applications, TinyML systems, and IoT solutions.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} dark`}>
      <body className="antialiased selection:bg-purple-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
