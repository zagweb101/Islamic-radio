import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Noto_Kufi_Arabic, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { PlayerProvider } from "@/components/player/player-provider";
import { MiniPlayer } from "@/components/player/mini-player";
import { BottomNav } from "@/components/navigation/bottom-nav";
import { InstallPrompt } from "@/components/pwa/install-prompt";
import { ServiceWorkerRegistrar } from "@/components/pwa/service-worker-registrar";
import { APP_NAME, APP_NAME_EN, APP_TAGLINE, BRAND_COLORS } from "@/lib/constants";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const notoKufiArabic = Noto_Kufi_Arabic({
  variable: "--font-noto-kufi",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${APP_NAME} | إذاعات إسلامية`,
    template: `%s | ${APP_NAME}`,
  },
  description: `${APP_NAME} - ${APP_TAGLINE}. استمع إلى إذاعات القرآن الكريم والحرمين الشريفين والمحاضرات والأذكار والأناشيد الهادفة.`,
  keywords: [
    "سكينة",
    "راديو إسلامي",
    "إذاعات إسلامية",
    "قرآن",
    "القرآن الكريم",
    "الحرمين",
    "أذكار",
    "أناشيد",
    "محاضرات",
    "بث مباشر",
    "SAKINA Radio",
    "Islamic radio",
    "Quran radio",
  ],
  authors: [{ name: APP_NAME_EN }],
  creator: APP_NAME_EN,
  publisher: APP_NAME_EN,
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icons/favicon.svg",
    apple: "/icons/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: APP_NAME,
    title: `${APP_NAME} | إذاعات إسلامية`,
    description: APP_TAGLINE,
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} | إذاعات إسلامية`,
    description: APP_TAGLINE,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: BRAND_COLORS.background },
    { media: "(prefers-color-scheme: light)", color: BRAND_COLORS.ivory },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${ibmPlexArabic.variable} ${notoKufiArabic.variable} ${inter.variable} font-sans antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <PlayerProvider>
            <div className="flex flex-col min-h-screen">
              <main className="flex-1 pb-player">
                {children}
              </main>
            </div>
            <MiniPlayer />
            <BottomNav />
          </PlayerProvider>
          <Toaster />
          <InstallPrompt />
          <ServiceWorkerRegistrar />
        </ThemeProvider>
      </body>
    </html>
  );
}
