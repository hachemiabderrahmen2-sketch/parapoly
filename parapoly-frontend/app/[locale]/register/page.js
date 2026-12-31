"use client";

import { useState } from "react";
import { register, login } from "@/lib/api";
import { useRouter } from "@/i18n/routing";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import Logo from "@/components/Logo";

const WILAYAS = [
  "أدرار", "الشلف", "الأغواط", "أم البواقي", "باتنة", "بجاية", "بسكرة", "بشار",
  "البليدة", "البويرة", "تمنراست", "تبسة", "تلمسان", "تيارت", "تيزي وزو", "الجزائر",
  "الجلفة", "جيجل", "سطيف", "سعيدة", "سكيكدة", "سيدي بلعباس", "عنابة", "قالمة",
  "قسنطينة", "المدية", "مستغانم", "المسيلة", "معسكر", "ورقلة", "وهران", "البيض",
  "إليزي", "برج بوعريريج", "بومرداس", "الطارف", "تندوف", "تيسمسيلت", "الوادي", "خنشلة",
  "سوق أهراس", "تيبازة", "ميلة", "عين الدفلى", "النعامة", "عين تموشنت", "غرداية", "غليزان",
  "تيميمون", "برج باجي مختار", "أولاد جلال", "بني عباس", "إن صالح", "إن قزام", "تقرت",
  "جانت", "المغير", "المنيعة",
];

export default function RegisterPage() {
  const t = useTranslations("register");
  const [form, setForm] = useState({
    email: "",
    password: "",
    full_name: "",
    phone: "",
    role: "seller",
    wilaya: "",
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await register(form);
      await login(form.email, form.password);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-lg w-full border border-gray-100">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <Logo size="lg" showText={false} />
          </div>
          <h1 className="text-2xl font-bold text-gray-800">{t("title")}</h1>
          <p className="text-gray-600 mt-2">{t("description")}</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700 mb-1.5 font-medium">{t("fullName")} *</label>
            <input
              type="text"
              value={form.full_name}
              onChange={(e) => handleChange("full_name", e.target.value)}
              required
              autoComplete="off"
              suppressHydrationWarning
              className={inputClass}
              placeholder="محمد أمين"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1.5 font-medium">{t("email")} *</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
              autoComplete="off"
              suppressHydrationWarning
              className={inputClass}
              placeholder="example@parapoly.dz"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1.5 font-medium">{t("password")} *</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => handleChange("password", e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
              suppressHydrationWarning
              className={inputClass}
              placeholder={t("passwordHint")}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1.5 font-medium">{t("phone")}</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                autoComplete="off"
                suppressHydrationWarning
                className={inputClass}
                placeholder="0550123456"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1.5 font-medium">{t("accountType")} *</label>
              <select
                value={form.role}
                onChange={(e) => handleChange("role", e.target.value)}
                suppressHydrationWarning
                className={inputClass}
              >
                <option value="seller">{t("seller")}</option>
                <option value="buyer">{t("buyer")}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-1.5 font-medium">{t("wilaya")} *</label>
            <select
              value={form.wilaya}
              onChange={(e) => handleChange("wilaya", e.target.value)}
              required
              suppressHydrationWarning
              className={inputClass}
            >
              <option value="">{t("selectWilaya")}</option>
              {WILAYAS.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3.5 rounded-xl hover:shadow-lg disabled:opacity-50 font-bold transition-all"
          >
            {loading ? t("submitting") : t("submit")}
          </button>
        </form>

        <p className="text-center text-gray-600 mt-5 text-sm">
          {t("hasAccount")}{" "}
          <Link href="/login" className="text-blue-600 hover:underline font-bold">
            {t("login")}
          </Link>
        </p>
      </div>
    </div>
  );
}