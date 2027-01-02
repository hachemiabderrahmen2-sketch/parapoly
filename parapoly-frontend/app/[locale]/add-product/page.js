"use client";

import { useState } from "react";
import { addProduct } from "@/lib/api";
import { useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { CATEGORIES } from "@/lib/categories";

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

export default function AddProductPage() {
  const t = useTranslations("addProduct");
  const [form, setForm] = useState({
    name: "", description: "", wholesalePrice: "",
    retailPrice: "", stockQuantity: "", minOrderQuantity: "1",
    category: "", wilaya: ""
  });
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [customCategory, setCustomCategory] = useState("");
  const router = useRouter();

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("wholesale_price", parseFloat(form.wholesalePrice));
      formData.append("retail_price", parseFloat(form.retailPrice));
      formData.append("stock_quantity", parseInt(form.stockQuantity));
      formData.append("min_order_quantity", parseInt(form.minOrderQuantity) || 1);
      
      // ✅ استخدام الفئة المخصصة أو المحددة
      const finalCategory = showCustomCategory ? customCategory : form.category;
      formData.append("category", finalCategory);
      
      formData.append("wilaya", form.wilaya);
      images.forEach(img => formData.append("images", img));

      await addProduct(formData);
      setSuccess(true);
      setForm({ name: "", description: "", wholesalePrice: "", retailPrice: "", stockQuantity: "", minOrderQuantity: "1", category: "", wilaya: "" });
      setImages([]);
      setShowCustomCategory(false);
      setCustomCategory("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{t("title")}</h1>
          <p className="text-gray-600">{t("description")}</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-4">
            ✓ {t("success")}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-2 font-medium">{t("productName")} *</label>
            <input type="text" value={form.name} onChange={(e) => handleChange("name", e.target.value)} required className={inputClass} />
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">{t("descriptionLabel")}</label>
            <textarea value={form.description} onChange={(e) => handleChange("description", e.target.value)} rows="3" className={inputClass} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">{t("wholesalePrice")} *</label>
              <input type="number" value={form.wholesalePrice} onChange={(e) => handleChange("wholesalePrice", e.target.value)} required className={inputClass} />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 font-medium">{t("retailPrice")} *</label>
              <input type="number" value={form.retailPrice} onChange={(e) => handleChange("retailPrice", e.target.value)} required className={inputClass} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">{t("stockQuantity")} *</label>
              <input type="number" value={form.stockQuantity} onChange={(e) => handleChange("stockQuantity", e.target.value)} required className={inputClass} />
            </div>
            <div>
              <label className="block text-gray-700 mb-2 font-medium">{t("minOrderQuantity")} *</label>
              <input type="number" min="1" value={form.minOrderQuantity} onChange={(e) => handleChange("minOrderQuantity", e.target.value)} required className={inputClass} />
              <p className="text-xs text-gray-500 mt-1">الحد الأدنى للطلب من هذا المنتج</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">{t("category")} *</label>
              <select
                value={showCustomCategory ? "__custom__" : form.category}
                onChange={(e) => {
                  if (e.target.value === "__custom__") {
                    setShowCustomCategory(true);
                    setForm(prev => ({ ...prev, category: "" }));
                  } else {
                    setShowCustomCategory(false);
                    setCustomCategory("");
                    handleChange("category", e.target.value);
                  }
                }}
                required
                className={inputClass}
              >
                <option value="">{t("selectCategory")}</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
                <option value="__custom__">➕ إضافة فئة جديدة...</option>
              </select>

              {showCustomCategory && (
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="اكتب اسم الفئة الجديدة..."
                  className={`${inputClass} mt-2`}
                  required
                />
              )}
            </div>
            <div>
              <label className="block text-gray-700 mb-2 font-medium">{t("wilaya")} *</label>
              <select value={form.wilaya} onChange={(e) => handleChange("wilaya", e.target.value)} required className={`${inputClass} bg-white`}>
                <option value="">{t("selectWilaya")}</option>
                {WILAYAS.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-gray-700 mb-2 font-medium">{t("images")} *</label>
            <input type="file" multiple accept="image/*" onChange={(e) => setImages(Array.from(e.target.files))} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" />
            {images.length > 0 && <p className="text-sm text-green-600 mt-2">✓ {t("imagesSelected", { count: images.length })}</p>}
          </div>

          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 font-bold transition-colors">
            {loading ? t("submitting") : t("submit")}
          </button>
        </form>
      </div>
    </div>
  );
}