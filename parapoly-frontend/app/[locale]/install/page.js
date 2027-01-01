"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";

export default function InstallPage() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [device, setDevice] = useState("unknown");
  const [isWhatsApp, setIsWhatsApp] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;

    if (/Android/i.test(ua)) setDevice("android");
    else if (/iPhone|iPad|iPod/i.test(ua)) setDevice("ios");
    else setDevice("desktop");

    if (/WhatsApp/i.test(ua)) setIsWhatsApp(true);

    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler);

    window.addEventListener("appinstalled", () => {
      setInstalled(true);
      setDeferredPrompt(null);
    });

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function handleInstall() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") setInstalled(true);
      setDeferredPrompt(null);
      return;
    }

    // لا يوجد prompt → افتح في المتصفح الخارجي
    const url = window.location.href;
    window.open(url, "_blank");
    alert("إذا لم تظهر نافذة التثبيت، افتح القائمة ⋮ ثم اختر: إضافة إلى الشاشة الرئيسية");
  }

  function copyLink() {
    const link = "https://parapoly-eta.vercel.app/ar/install";
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function openInChrome() {
    const url = window.location.href;
    window.open("intent://" + url.replace(/^https?:\/\//, "") + "#Intent;scheme=https;package=com.android.chrome;end");
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-xl">
          <span className="text-white font-bold text-5xl">P</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          تثبيت Parapoly
        </h1>
        <p className="text-gray-600">
          ثبّت التطبيق للوصول السريع دون فتح المتصفح
        </p>
      </div>

      {/* ⚠️ تنبيه WhatsApp */}
      {isWhatsApp && (
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-5 mb-6 text-center">
          <div className="text-4xl mb-2">⚠️</div>
          <h2 className="text-lg font-bold text-amber-800 mb-2">
            أنت تفتح من داخل WhatsApp
          </h2>
          <p className="text-amber-700 mb-4 text-sm">
            التثبيت المباشر لا يعمل داخل WhatsApp. افتح الرابط في Chrome أولاً.
          </p>
          <button
            onClick={openInChrome}
            className="bg-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-700 transition-colors"
          >
            🌐 فتح في Chrome
          </button>
        </div>
      )}

      {/* ✅ تم التثبيت */}
      {installed && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center mb-6">
          <div className="text-5xl mb-3">✅</div>
          <h2 className="text-xl font-bold text-green-800 mb-2">تم التثبيت بنجاح!</h2>
          <p className="text-green-700">ابحث عن أيقونة Parapoly على شاشتك الرئيسية</p>
        </div>
      )}

      {/* 📱 زر التثبيت الرئيسي */}
      {!installed && (
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-6 text-white text-center mb-6 shadow-xl">
          <h2 className="text-xl font-bold mb-2">📲 تثبيت سريع</h2>
          <p className="mb-4 text-green-50 text-sm">
            {deferredPrompt
              ? "اضغط الزر لتثبيت التطبيق فوراً"
              : "اضغط الزر للمحاولة، أو استخدم الخطوات بالأسفل"}
          </p>
          <button
            onClick={handleInstall}
            className="bg-white text-green-700 px-8 py-3 rounded-xl font-bold hover:bg-green-50 transition-all shadow-lg"
          >
            ⬇️ تثبيت التطبيق الآن
          </button>
        </div>
      )}

      {/* 📋 خطوات حسب الجهاز */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        {device === "ios" ? (
          <>
            <h2 className="text-xl font-bold text-gray-800 mb-4">🍎 خطوات التثبيت على iPhone</h2>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</span>
                <p className="text-gray-700">افتح الرابط في <strong>Safari</strong> (ليس Chrome)</p>
              </li>
              <li className="flex gap-3">
                <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</span>
                <p className="text-gray-700">اضغط زر <strong>المشاركة</strong> (مربع مع سهم لأعلى)</p>
              </li>
              <li className="flex gap-3">
                <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">3</span>
                <p className="text-gray-700">اختر <strong>"إضافة إلى الشاشة الرئيسية"</strong></p>
              </li>
            </ol>
          </>
        ) : device === "android" ? (
          <>
            <h2 className="text-xl font-bold text-gray-800 mb-4">🤖 خطوات التثبيت على Android</h2>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="bg-green-100 text-green-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</span>
                <p className="text-gray-700">افتح الرابط في <strong>Chrome</strong></p>
              </li>
              <li className="flex gap-3">
                <span className="bg-green-100 text-green-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</span>
                <p className="text-gray-700">اضغط <strong>⋮</strong> ثم <strong>"تثبيت التطبيق"</strong></p>
              </li>
              <li className="flex gap-3">
                <span className="bg-green-100 text-green-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">3</span>
                <p className="text-gray-700">اضغط <strong>"تثبيت"</strong></p>
              </li>
            </ol>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-gray-800 mb-4">💻 التثبيت على الكمبيوتر</h2>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="bg-purple-100 text-purple-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</span>
                <p className="text-gray-700">في Chrome/Edge، اضغط أيقونة <strong>⊕</strong> في شريط العنوان</p>
              </li>
              <li className="flex gap-3">
                <span className="bg-purple-100 text-purple-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</span>
                <p className="text-gray-700">أو <strong>⋮</strong> → <strong>"تثبيت Parapoly"</strong></p>
              </li>
            </ol>
          </>
        )}
      </div>

      {/* ✨ المميزات */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">✨ مميزات التطبيق</h2>
        <ul className="space-y-3">
          <li className="flex items-start gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="text-gray-700">وصول سريع بنقرة واحدة من الشاشة الرئيسية</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="text-gray-700">تجربة تطبيق حقيقي بدون شريط المتصفح</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="text-gray-700">يعمل جزئياً بدون إنترنت</span>
          </li>
        </ul>
      </div>

      {/* 📤 مشاركة */}
      <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
        <h3 className="font-bold text-gray-800 mb-3">📤 شارك التطبيق مع الآخرين</h3>
        <div className="flex gap-2">
          <input
            type="text"
            readOnly
            value="https://parapoly-eta.vercel.app/ar/install"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
          />
          <button
            onClick={copyLink}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-bold"
          >
            {copied ? "✅ تم" : "📋 نسخ"}
          </button>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link href="/" className="text-blue-600 hover:text-blue-700 font-bold">
          ← العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}