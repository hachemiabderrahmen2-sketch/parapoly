"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { useState, useEffect } from "react";

export default function InstallPage() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  async function handleInstall() {
    if (!deferredPrompt) {
      alert("افتح قائمة المتصفح واختر 'إضافة إلى الشاشة الرئيسية'");
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;

    if (outcome === "accepted") {
      setInstalled(true);
    }

    setDeferredPrompt(null);
  }

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isAndroid = /Android/.test(navigator.userAgent);

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-xl">
          <span className="text-white font-bold text-5xl">P</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          {isIOS
            ? "تثبيت Parapoly على iPhone"
            : isAndroid
            ? "تثبيت Parapoly على Android"
            : "تثبيت Parapoly"}
        </h1>
        <p className="text-gray-600">
          ثبّت التطبيق للوصول السريع دون فتح المتصفح
        </p>
      </div>

      {/* زر التثبيت المباشر */}
      {deferredPrompt && !installed && (
        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white text-center mb-8 shadow-xl">
          <h2 className="text-xl font-bold mb-3">📱 تثبيت سريع</h2>
          <p className="mb-4 text-blue-100">اضغط الزر أدناه لتثبيت التطبيق فوراً</p>
          <button
            onClick={handleInstall}
            className="bg-white text-blue-700 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition-all shadow-lg"
          >
            ⬇️ تثبيت التطبيق الآن
          </button>
        </div>
      )}

      {installed && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center mb-8">
          <div className="text-5xl mb-3">✅</div>
          <h2 className="text-xl font-bold text-green-800 mb-2">تم التثبيت بنجاح!</h2>
          <p className="text-green-700">ابحث عن أيقونة Parapoly على شاشتك الرئيسية</p>
        </div>
      )}

      {/* تعليمات حسب الجهاز */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
        {isIOS ? (
          <>
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🍎</span> خطوات التثبيت على iPhone/iPad
            </h2>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</span>
                <p className="text-gray-700">اضغط على زر <strong>المشاركة</strong> (مربع مع سهم لأعلى) في أسفل Safari</p>
              </li>
              <li className="flex gap-3">
                <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</span>
                <p className="text-gray-700">مرر للأسفل واختر <strong>"إضافة إلى الشاشة الرئيسية"</strong></p>
              </li>
              <li className="flex gap-3">
                <span className="bg-blue-100 text-blue-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">3</span>
                <p className="text-gray-700">اضغط <strong>"إضافة"</strong> في الزاوية العلوية</p>
              </li>
            </ol>
          </>
        ) : isAndroid ? (
          <>
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🤖</span> خطوات التثبيت على Android
            </h2>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="bg-green-100 text-green-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</span>
                <p className="text-gray-700">اضغط على <strong>⋮</strong> (ثلاث نقاط) في أعلى Chrome</p>
              </li>
              <li className="flex gap-3">
                <span className="bg-green-100 text-green-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</span>
                <p className="text-gray-700">اختر <strong>"إضافة إلى الشاشة الرئيسية"</strong> أو <strong>"تثبيت التطبيق"</strong></p>
              </li>
              <li className="flex gap-3">
                <span className="bg-green-100 text-green-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">3</span>
                <p className="text-gray-700">اضغط <strong>"تثبيت"</strong> في النافذة المنبثقة</p>
              </li>
            </ol>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💻</span> التثبيت على الكمبيوتر
            </h2>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="bg-purple-100 text-purple-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">1</span>
                <p className="text-gray-700">في Chrome/Edge، اضغط على أيقونة <strong>⊕</strong> في شريط العنوان</p>
              </li>
              <li className="flex gap-3">
                <span className="bg-purple-100 text-purple-700 w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">2</span>
                <p className="text-gray-700">أو اضغط <strong>⋮</strong> → <strong>"تثبيت Parapoly"</strong></p>
              </li>
            </ol>
          </>
        )}
      </div>

      {/* مميزات التطبيق */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4">✨ مميزات التطبيق</h2>
        <ul className="space-y-3">
          <li className="flex items-start gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="text-gray-700">وصول سريع بنقرة واحدة من الشاشة الرئيسية</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="text-gray-700">يعمل بدون شريط المتصفح (تجربة تطبيق حقيقي)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="text-gray-700">تحميل أسرع مع التخزين المؤقت</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-green-600 text-xl">✓</span>
            <span className="text-gray-700">يعمل جزئياً بدون إنترنت</span>
          </li>
        </ul>
      </div>

      {/* رابط مشاركة */}
      <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
        <h3 className="font-bold text-gray-800 mb-3">📤 شارك التطبيق مع الآخرين</h3>
        <div className="flex gap-2">
          <input
            type="text"
            readOnly
            value="https://parapoly-eta.vercel.app/install"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm"
          />
          <button
            onClick={() => {
              navigator.clipboard.writeText("https://parapoly-eta.vercel.app/install");
              alert("تم نسخ الرابط!");
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-bold"
          >
            📋 نسخ
          </button>
        </div>
      </div>

      <div className="text-center mt-8">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-700 font-bold"
        >
          ← العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}