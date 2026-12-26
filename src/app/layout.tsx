import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono, Ubuntu } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/lib/auth-context";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.blankon.tech/internal"),
  title: {
    default: "BlankOn Digital Tech | Internal Management System",
    template: "%s | BlankOn IMS",
  },
  description:
    "Portal Manajemen Internal BlankOn Digital Tech - Manajemen Proyek, Tim, dan Orkestrasi Edge Infrastructure.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  icons: {
    icon: [
      {
        url: "https://www.blankon.tech/BlankOn%20Logo.svg",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "https://www.blankon.tech/BlankOn%20Logo%20Dark-Mode.svg",
        media: "(prefers-color-scheme: dark)",
      },
    ],
  },
};

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  variable: "--font-ubuntu",
  weight: ["300", "400", "500", "700"],
  style: "normal",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${ubuntu.variable} font-sans min-h-screen bg-white dark:bg-black text-foreground antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
