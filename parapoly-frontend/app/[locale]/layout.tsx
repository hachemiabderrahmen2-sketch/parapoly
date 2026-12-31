import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, unstable_setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Script from "next/script";

export const metadata = {
  title: { default: "Parapoly", template: "%s | Parapoly" },
  description: "Parapoly - Algeria independent entrepreneurs platform. Wholesale and retail prices.",
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "ar_DZ",
    url: "https://parapoly-eta.vercel.app",
    siteName: "Parapoly",
    title: "Parapoly - Algeria Independent Entrepreneurs Platform",
    description: "Wholesale and retail products from verified entrepreneurs in Algeria",
    images: [
      {
        url: "https://parapoly-eta.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Parapoly",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parapoly",
    description: "Algeria Independent Entrepreneurs Platform",
    images: ["https://parapoly-eta.vercel.app/og-image.jpg"],
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon-192.png" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0891b2",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  const { locale } = params;

  if (!locales.includes(locale as any)) {
    notFound();
  }

  unstable_setRequestLocale(locale);

  const messages = await getMessages();
  const isRTL = locale === "ar";

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0891b2" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="font-sans antialiased bg-gray-50" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
        <Script src="/register-sw.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}