"use client";

import { useState } from "react";
import { requestCustomProduct } from "@/lib/api";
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

export default function RequestPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    product_name: "",
    specifications: "",
    target_price: "",
    wilaya: "",
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMsg("");
    setLoading(true);

    try {
      const result = await requestCustomProduct(form);
      setMsg("✅ " + result.message);
      setForm({
        name: "",
        email: "",
        phone: "",
        product_name: "",
        specifications: "",
        target_price: "",
        wilaya: "",
      });
    } catch (err) {
      setMsg("❌ " + err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all";

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="bg-white p-8 rounded-2xl shadow-xl max-w-2xl w-full border border-gray-100">
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <Logo size="lg" showText={false} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            📝 اطلب منتجاً غير متوفر
          </h1>
          <p className="text-gray-600">
            لا تجد ما تبحث عنه؟ أخبرنا بالمواصفات وسنجده لك من مقاولينا!
          </p>
        </div>

        {msg && (
          <div className={`border px-4 py-3 rounded-xl mb-6 text-sm ${
            msg.includes("✅")
              ? "bg-green-50 border-green-200 text-green-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}>
            {msg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1.5 font-medium">الاسم الكامل *</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                required
                className={inputClass}
                placeholder="محمد أمين"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1.5 font-medium">البريد الإلكتروني *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                required
                className={inputClass}
                placeholder="example@parapoly.dz"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-1.5 font-medium">رقم الهاتف</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              className={inputClass}
              placeholder="0550123456"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1.5 font-medium">اسم المنتج المطلوب *</label>
            <input
              type="text"
              value={form.product_name}
              onChange={(e) => handleChange("product_name", e.target.value)}
              required
              className={inputClass}
              placeholder="مثال: حاسوب محمول Dell Latitude"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1.5 font-medium">المواصفات التفصيلية</label>
            <textarea
              value={form.specifications}
              onChange={(e) => handleChange("specifications", e.target.value)}
              rows={4}
              className={inputClass}
              placeholder="اللون، الحجم، الموديل، المواصفات التقنية..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1.5 font-medium">السعر المستهدف (دج)</label>
              <input
                type="number"
                value={form.target_price}
                onChange={(e) => handleChange("target_price", e.target.value)}
                className={inputClass}
                placeholder="50000"
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1.5 font-medium">الولاية</label>
              <select
                value={form.wilaya}
                onChange={(e) => handleChange("wilaya", e.target.value)}
                className={inputClass}
              >
                <option value="">اختر الولاية...</option>
                {WILAYAS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3.5 rounded-xl hover:shadow-lg disabled:opacity-50 font-bold transition-all"
          >
            {loading ? "جاري إرسال الطلب..." : "إرسال الطلب"}
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-4">
          سيتم التواصل معك خلال 24-48 ساعة عبر البريد أو الهاتف
        </p>
      </div>
    </div>
  );
}