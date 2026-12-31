"use client";

import { useState } from "react";
import { notifyWhenAvailable } from "@/lib/api";
import { useTranslations } from "next-intl";

export default function NotifyButton({ productId }) {
  const t = useTranslations("notifyButton");
  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg("");

    try {
      const result = await notifyWhenAvailable(productId, email, phone || null);
      setMsg("✅ " + result.message);
      setSuccess(true);
      setEmail("");
      setPhone("");
      setTimeout(() => setShowForm(false), 3000);
    } catch (err) {
      setMsg("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  }

  // بعد النجاح
  if (success) {
    return (
      <div className="mt-3 bg-green-50 border border-green-200 rounded-xl p-3 text-center">
        <svg className="w-8 h-8 text-green-500 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-green-700 text-sm font-bold">{t("success")}</p>
        <p className="text-green-600 text-xs mt-1">{t("successDescription")}</p>
      </div>
    );
  }

  return (
    <div className="mt-3">
      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full bg-gradient-to-r from-gray-700 to-gray-900 text-white py-2.5 rounded-xl hover:shadow-lg transition-all text-sm font-bold flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {t("title")}
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2 bg-gray-50 rounded-xl p-3 border border-gray-200">
          <p className="text-xs text-gray-600 font-medium mb-2">{t("description")}</p>

          <input
            type="email"
            placeholder={t("emailPlaceholder") + " *"}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
          />

          <input
            type="tel"
            placeholder={t("phonePlaceholder")}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100"
          />

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  {t("submitting")}
                </span>
              ) : (
                t("submit")
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setMsg("");
              }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100 transition-colors"
            >
              {t("cancel")}
            </button>
          </div>

          {msg && (
            <p className={`text-xs mt-2 ${msg.includes("✅") ? "text-green-600" : "text-red-600"}`}>
              {msg}
            </p>
          )}
        </form>
      )}
    </div>
  );
}