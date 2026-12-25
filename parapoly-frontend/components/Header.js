"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { clearToken, getToken } from "@/lib/api";
import { useRouter } from "next/navigation";
import Logo from "./Logo";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsLoggedIn(!!getToken());
  }, []);

  function handleLogout() {
    clearToken();
    setIsLoggedIn(false);
    router.push("/");
  }

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <Logo size="md" />
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              الرئيسية
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              المنتجات
            </Link>
            <Link href="/request" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
              طلب منتج
            </Link>

            {isLoggedIn ? (
              <>
                <Link href="/add-product" className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-5 py-2 rounded-full hover:shadow-lg transition-all font-bold">
                  + إضافة منتج
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-red-600 hover:text-red-700 transition-colors font-medium"
                >
                  خروج
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                  تسجيل الدخول
                </Link>
                <Link href="/register" className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-5 py-2 rounded-full hover:shadow-lg transition-all font-bold">
                  إنشاء حساب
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
            <Link href="/" className="block text-gray-700 hover:text-blue-600">الرئيسية</Link>
            <Link href="/products" className="block text-gray-700 hover:text-blue-600">المنتجات</Link>
            <Link href="/request" className="block text-gray-700 hover:text-blue-600">طلب منتج</Link>
            {isLoggedIn ? (
              <>
                <Link href="/add-product" className="block text-blue-600 font-bold">+ إضافة منتج</Link>
                <button onClick={handleLogout} className="block text-red-600">تسجيل الخروج</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-gray-700 hover:text-blue-600">تسجيل الدخول</Link>
                <Link href="/register" className="block text-blue-600 font-bold">إنشاء حساب</Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}