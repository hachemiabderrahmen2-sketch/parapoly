"use client";

import { Link } from "@/i18n/routing";
import SmartImage from "./SmartImage";
import { useState } from "react";
import { notifyWhenAvailable } from "@/lib/api";
import { useTranslations } from "next-intl";

export default function ProductCard({ product }) {
  const t = useTranslations("productCard");
  const tn = useTranslations("notifyButton");
  const profit = product.retail_price - product.wholesale_price;
  const hasImage = product.images && product.images.length > 0;
  const isOutOfStock = product.stock_quantity === 0 || !product.is_available;

  const [showNotifyForm, setShowNotifyForm] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifyMsg, setNotifyMsg] = useState("");
  const [notifyLoading, setNotifyLoading] = useState(false);

  async function handleNotify(e) {
    e.preventDefault();
    setNotifyLoading(true);
    setNotifyMsg("");
    try {
      const result = await notifyWhenAvailable(product.id, notifyEmail);
      setNotifyMsg("✅ " + result.message);
      setShowNotifyForm(false);
      setNotifyEmail("");
    } catch (err) {
      setNotifyMsg("❌ " + err.message);
    } finally {
      setNotifyLoading(false);
    }
  }

  return (
    <div className="block group">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 h-full flex flex-col border border-gray-100 overflow-hidden hover:-translate-y-1">
        {/* صورة المنتج */}
        <Link href={`/products/${product.id}`} className="relative h-52 overflow-hidden bg-gray-50 block">
          {hasImage ? (
            <SmartImage
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-100 via-cyan-100 to-green-100 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-20 h-20 text-blue-400 mx-auto opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
                <p className="text-blue-500 text-sm font-medium mt-2">{product.name}</p>
              </div>
            </div>
          )}

          {/* شارة الفئة */}
          {product.category && (
            <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-blue-700 text-xs px-3 py-1.5 rounded-full font-bold shadow-sm">
              {product.category}
            </span>
          )}

          {/* شارة الربح */}
          {profit > 0 && (
            <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-sm">
              +{profit.toLocaleString()} دج
            </span>
          )}

          {/* شارة نفاد المخزون */}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm">
                ⚠️ {t("outOfStockBadge")}
              </span>
            </div>
          )}
        </Link>

        {/* تفاصيل المنتج */}
        <div className="p-5 flex-1 flex flex-col">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-bold text-gray-800 text-lg mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>

          {/* الولاية */}
          {product.wilaya && (
            <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {product.wilaya}
            </p>
          )}

          <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1 leading-relaxed">
            {product.description || t("defaultDescription")}
          </p>

          {/* الأسعار */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 mb-3">
            <div className="flex justify-between items-center mb-2 pb-2 border-b border-blue-100">
              <span className="text-xs text-gray-600 font-medium">{t("wholesalePrice")}</span>
              <span className="font-bold text-green-600 text-lg">
                {product.wholesale_price?.toLocaleString()} <span className="text-xs">دج</span>
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600 font-medium">{t("retailPrice")}</span>
              <span className="font-bold text-blue-600">
                {product.retail_price?.toLocaleString()} <span className="text-xs">دج</span>
              </span>
            </div>
          </div>

          {/* المخزون والحالة */}
          <div className="flex justify-between items-center text-xs pt-3 border-t border-gray-100 mb-3">
            <span className="flex items-center gap-1.5 text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              {product.stock_quantity} {t("pieces")}
            </span>
            <span className={`px-2.5 py-1 rounded-full font-bold ${
              product.is_available
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}>
              {product.is_available ? `✓ ${t("available")}` : `✗ ${t("outOfStock")}`}
            </span>
          </div>

          {/* أزرار الإجراء */}
          {isOutOfStock ? (
            <div className="mt-2">
              {!showNotifyForm ? (
                <button
                  onClick={() => setShowNotifyForm(true)}
                  className="w-full bg-gray-800 text-white py-2.5 rounded-xl hover:bg-gray-900 transition-colors text-sm font-bold"
                >
                  🔔 {t("notifyMe")}
                </button>
              ) : (
                <form onSubmit={handleNotify} className="space-y-2">
                  <input
                    type="email"
                    placeholder={tn("emailPlaceholder")}
                    required
                    value={notifyEmail}
                    onChange={(e) => setNotifyEmail(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={notifyLoading}
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-bold disabled:opacity-50"
                    >
                      {notifyLoading ? tn("submitting") : tn("submit")}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowNotifyForm(false)}
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50"
                    >
                      {tn("cancel")}
                    </button>
                  </div>
                </form>
              )}
              {notifyMsg && (
                <p className={`text-xs mt-2 ${notifyMsg.includes("✅") ? "text-green-600" : "text-red-600"}`}>
                  {notifyMsg}
                </p>
              )}
            </div>
          ) : (
            <Link
              href={`/products/${product.id}`}
              className="block w-full bg-blue-600 text-white py-2.5 rounded-xl hover:bg-blue-700 transition-colors text-sm font-bold text-center"
            >
              {t("viewDetails")}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}