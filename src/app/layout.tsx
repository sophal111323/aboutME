import type { Metadata, Viewport } from "next";
import {
  Inter,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Kantumruy_Pro,
} from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const kantumruyPro = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-khmer",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sokphal.site | Full-Stack Software Architect & UI/UX Engineer",
    template: "%s | Sokphal.site",
  },
  description:
    "Full-Stack Software Architect & UI/UX Engineer ដែលរចនា និងអភិវឌ្ឍកម្មវិធីវេបល្បឿនលឿន API មានសុវត្ថិភាព និងប្រព័ន្ធ PostgreSQL ប្រកបដោយគុណភាពខ្ពស់។",
  keywords: [
    "Full-Stack Developer",
    "Software Architect",
    "Next.js",
    "TypeScript",
    "UI/UX Engineer",
    "PostgreSQL",
  ],
  icons: {
    icon: "/images/sophal.png",
    apple: "/images/sophal.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#08060D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="km"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} ${kantumruyPro.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#08060D] text-[#F8FAFC] selection:bg-[#7C3AED]/40 selection:text-[#DDD6FE]">
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "rgba(16, 11, 25, 0.9)",
              border: "1px solid rgba(196, 181, 253, 0.2)",
              color: "#F8FAFC",
              backdropFilter: "blur(16px)",
            },
          }}
        />
      </body>
    </html>
  );
}
