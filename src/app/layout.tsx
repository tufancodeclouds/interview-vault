import type { Metadata } from "next";
import "./globals.css";

import ReduxProvider from "@/providers/ReduxProvider";
import AppThemeProvider from "@/providers/ThemeProvider";
import AuthProvider from "@/providers/AuthProvider";
import { Toaster } from "react-hot-toast";

// Google Fonts Import
import { Poppins, Inter, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/navbar/Navbar";

// Font Configurations
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Interview Vault - Master Your Interview Game",
  description:
    "Save, organize, and revise interview questions. Your personal vault for interview mastery with intelligent translations and smart categorization.",
  keywords:
    "interview, questions, preparation, vault, revision, learning, bengali, english, interview vault",
  authors: [{ name: "Interview Vault Team" }],
  creator: "Interview Vault",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://interviewvault.app",
    title: "Interview Vault - Master Your Interview Game",
    description:
      "Save, organize, and revise interview questions. Your personal vault for interview mastery.",
    images: [
      {
        url: "https://interviewvault.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Interview Vault",
      },
    ],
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
      className={`${poppins.variable} ${inter.variable} ${spaceGrotesk.variable}`}
    >
      <head>
        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* JetBrains Mono for code (optional) */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        <ReduxProvider>
          <AuthProvider>
            <AppThemeProvider>
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: "#1e293b",
                    color: "#f1f5f9",
                    border: "1px solid rgba(148, 163, 184, 0.2)",
                    backdropFilter: "blur(10px)",
                    borderRadius: "12px",
                  },
                }}
              />
              <Navbar />
              {children}
            </AppThemeProvider>
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}