import "../globals.css";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, unstable_setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales } from "@/i18n/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: {
    default: "Parapoly - منصة المقاولين الذاتيين",
    template: "%s | Parapoly",
  },
  description:
    "معرض منتجات المقاولين الذاتيين في الجزائر - أسعار الجملة والتجزئة. ابدأ تجارتك بذكاء مع Parapoly.",
  keywords: [
    "مقاول ذاتي", "الجزائر", "تجارة", "منتجات", "جملة", "تجزئة",
    "Parapoly", "parapoly", "entrepreneur", "Algérie",
  ],
  authors: [{ name: "Parapoly Team" }],
  creator: "Parapoly",
  publisher: "Parapoly",
  openGraph: {
    type: "website",
    locale: "ar_DZ",
    url: "https://parapoly-eta.vercel.app",
    siteName: "Parapoly",
    title: "Parapoly - منصة المقاولين الذاتيين في الجزائر",
    description: "معرض منتجات المقاولين الذاتيين في الجزائر - أسعار الجملة والتجزئة",
    images: [
      {
        url: "https://parapoly-eta.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Parapoly - منصة المقاولين الذاتيين",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parapoly - منصة المقاولين الذاتيين",
    description: "معرض منتجات المقاولين الذاتيين في الجزائر - أسعار الجملة والتجزئة",
    images: ["https://parapoly-eta.vercel.app/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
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

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  if (!locales.includes(locale as any)) {
    notFound();
  }

  // ✅ هذا السطر يحل المشكلة
  unstable_setRequestLocale(locale);

  const messages = await getMessages();
  const isRTL = locale === "ar";

  return (
    <html lang={locale} dir={isRTL ? "rtl" : "ltr"} suppressHydrationWarning>
      <body className="font-sans antialiased bg-gray-50" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}