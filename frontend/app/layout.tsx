import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
// app/layout.tsx
import localFont from 'next/font/local'

const mySerif = localFont({
  src: '../public/fonts/Gambarino-Regular.woff2',
  variable: '--font-serif',
  weight: '100',
  style: 'bold',
})

const outfit = Outfit({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Kagami",
  description: "Daily technology signals for founders and engineers",
  icons: {
    icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(outfit.variable, mySerif.variable)}
    >
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider>
          <main className="mx-auto w-11/12 md:w-4/5 lg:w-1/2 py-8">
            <Header />

            {children}

            <Footer />
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
