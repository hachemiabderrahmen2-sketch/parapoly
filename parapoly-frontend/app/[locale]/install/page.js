"use client";

import { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export default function InstallPage() {
  const t = useTranslations("install");
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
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
    setLoading(true);

    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") setInstalled(true);
      setDeferredPrompt(null);
      setLoading(false);
      return;
    }

    const url = window.location.href;
    window.open(`intent://${url.replace(/^https?:\/\//, "")}#Intent;scheme=https;package=com.android.chrome;end`);
    setLoading(false);
  }

  function copyLink() {
    const link = `https://parapoly-eta.vercel.app/${window.location.pathname.split("/")[1]}/install`;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-3xl mx-auto mb-4 flex items-center justify-center shadow-2xl">
            <span className="text-white font-bold text-6xl">P</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {t("title")}
          </h1>
          <p className="text-gray-600">
            {t("subtitle")}
          </p>
        </div>

        {installed ? (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-green-600 mb-2">{t("installed")}</h2>
            <p className="text-gray-600">{t("installedDesc")}</p>
          </div>
        ) : (
          <>
            <button
              onClick={handleInstall}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-5 rounded-2xl font-bold text-xl hover:shadow-2xl transition-all shadow-lg disabled:opacity-50"
            >
              {loading ? t("installing") : t("installBtn")}
            </button>

            <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
              <h3 className="font-bold text-gray-800 mb-4 text-center">{t("features")}</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-gray-700">{t("feature1")}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-gray-700">{t("feature2")}</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-green-600 text-xl">✓</span>
                  <span className="text-gray-700">{t("feature3")}</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 mt-6 text-center">
              <h3 className="font-bold text-gray-800 mb-3">{t("share")}</h3>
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
                  {copied ? t("copied") : t("copy")}
                </button>
              </div>
            </div>
          </>
        )}

        <div className="text-center mt-8">
          <Link href="/" className="text-blue-600 hover:text-blue-700 font-bold">
            {t("back")}
          </Link>
        </div>
      </div>
    </div>
  );
}