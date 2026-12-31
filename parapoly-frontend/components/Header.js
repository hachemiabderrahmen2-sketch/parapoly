"use client";

import { useState, useEffect } from "react";
import { clearToken, getToken } from "@/lib/api";
import { useRouter, usePathname, Link } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";
import Logo from "./Logo";

const LOCALES = [
  { code: "ar", label: "العربية" },
  { code: "fr", label: "Français" },
  { code: "en", label: "English" },
];

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  function handleLogout() {
    clearToken();
    setIsLoggedIn(false);
    router.push("/");
  }

  function switchLanguage(newLocale) {
    router.replace(pathname, { locale: newLocale });
    setLangOpen(false);
  }

  const currentLocale = LOCALES.find((l) => l.code === locale) || LOCALES[0];

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Logo size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              {t("home")}
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              {t("products")}
            </Link>
            <Link href="/request" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              {t("requestProduct")}
            </Link>

            {/* ✅ زر تبديل اللغة */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-gray-700 hover:text-blue-600 transition-colors font-medium border border-gray-200 rounded-full px-3 py-1.5 hover:border-blue-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm">{currentLocale.label}</span>
                <svg className={`w-3 h-3 transition-transform ${langOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {langOpen && (
                <div className="absolute top-full mt-2 end-0 bg-white border border-gray-200 rounded-xl shadow-lg py-2 min-w-[140px] z-50">
                  {LOCALES.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => switchLanguage(l.code)}
                      className={`w-full text-start px-4 py-2 text-sm hover:bg-blue-50 transition-colors ${
                        l.code === locale ? "text-blue-600 font-bold" : "text-gray-700"
                      }`}
                    >
                      {l.code === locale ? "✓ " : ""}{l.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isLoggedIn ? (
              <>
                <Link href="/add-product" className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-5 py-2 rounded-full hover:shadow-lg transition-all font-bold">
                  + {t("addProduct")}
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-700 transition-colors font-medium"
                >
                  {t("logout")}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  {t("login")}
                </Link>
                <Link href="/register" className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-5 py-2 rounded-full hover:shadow-lg transition-all font-bold">
                  {t("register")}
                </Link>
              </>
            )}
          </nav>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t pt-4">
            <Link href="/" className="block text-gray-700 hover:text-blue-600">{t("home")}</Link>
            <Link href="/products" className="block text-gray-700 hover:text-blue-600">{t("products")}</Link>
            <Link href="/request" className="block text-gray-700 hover:text-blue-600">{t("requestProduct")}</Link>

            {/* ✅ زر اللغة في قائمة الجوال */}
            <div className="pt-2 border-t">
              <p className="text-xs text-gray-500 mb-2">🌐 Language</p>
              <div className="flex gap-2">
                {LOCALES.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => switchLanguage(l.code)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${
                      l.code === locale
                        ? "bg-blue-600 text-white border-blue-600"
                        : "border-gray-300 text-gray-700 hover:border-blue-400"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>

            {isLoggedIn ? (
              <>
                <Link href="/add-product" className="block text-blue-600 font-bold">+ {t("addProduct")}</Link>
                <button onClick={handleLogout} className="block text-red-600">{t("logout")}</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-gray-700 hover:text-blue-600">{t("login")}</Link>
                <Link href="/register" className="block text-blue-600 font-bold">{t("register")}</Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}