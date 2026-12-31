"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Link } from "@/i18n/routing";
import SmartImage from "@/components/SmartImage";
import NotifyButton from "@/components/NotifyButton";
import { useTranslations } from "next-intl";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function ProductDetailsPage() {
  const t = useTranslations("productDetails");
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    async function loadProduct() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/products/${params.id}`);
        if (!res.ok) throw new Error(t("notFound"));
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    if (params.id) loadProduct();
  }, [params.id, t]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-gray-600">{t("loading")}</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center bg-white p-8 rounded-xl shadow-lg">
          <svg className="w-20 h-20 mx-auto text-red-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{t("notFound")}</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 inline-block">
            {t("backToHome")}
          </Link>
        </div>
      </div>
    );
  }

  const images = product.images || [];
  const isOutOfStock = product.stock_quantity === 0 || !product.is_available;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 text-sm text-gray-600">
        <Link href="/" className="hover:text-blue-600">{t("breadcrumb.home")}</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-blue-600">{t("breadcrumb.products")}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* قسم الصور */}
        <div>
          {/* الصورة الرئيسية */}
          <div className="bg-white rounded-xl overflow-hidden shadow-md mb-4 relative">
            {images.length > 0 ? (
              <SmartImage
                src={images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            ) : (
              <div className="w-full h-96 bg-gray-200 flex items-center justify-center">
                <svg className="w-24 h-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}

            {/* شارة نفاد المخزون */}
            {isOutOfStock && (
              <div className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                ⚠️ {t("outOfStock")}
              </div>
            )}
          </div>

          {/* الصور المصغرة */}
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`border-2 rounded-lg overflow-hidden transition-all ${
                    selectedImage === idx ? "border-blue-600 scale-105" : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <SmartImage src={img} alt={`${t("image")} ${idx + 1}`} className="w-full h-20 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* قسم التفاصيل */}
        <div>
          <div className="bg-white rounded-xl shadow-md p-6">
            {/* الفئة والحالة والولاية */}
            <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
              <div className="flex flex-wrap gap-2">
                {product.category && (
                  <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-bold">
                    {product.category}
                  </span>
                )}
                {product.wilaya && (
                  <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {product.wilaya}
                  </span>
                )}
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                product.is_available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              }`}>
                {product.is_available ? `✓ ${t("available")}` : `✗ ${t("notAvailable")}`}
              </span>
            </div>

            {/* الاسم */}
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {product.name}
            </h1>

            {/* الوصف */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              {product.description || t("noDescription")}
            </p>

            {/* الأسعار */}
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-6 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">💰 {t("wholesalePrice")}</p>
                  <p className="text-3xl font-bold text-green-600">
                    {product.wholesale_price?.toLocaleString()} دج
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">🏷️ {t("retailPrice")}</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {product.retail_price?.toLocaleString()} دج
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600">
                  💵 {t("profit")}: <span className="font-bold text-green-600">
                    {(product.retail_price - product.wholesale_price).toLocaleString()} دج
                  </span> {t("perPiece")}
                </p>
              </div>
            </div>

            {/* المخزون */}
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-2">📦 {t("stock")}</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      product.stock_quantity > 10 ? "bg-green-500" : 
                      product.stock_quantity > 0 ? "bg-yellow-500" : "bg-red-500"
                    }`}
                    style={{ width: `${Math.min((product.stock_quantity / 100) * 100, 100)}%` }}
                  ></div>
                </div>
                <p className="text-xl font-bold text-gray-800">
                  {product.stock_quantity} {t("pieces")}
                </p>
              </div>
            </div>

            {/* أزرار التواصل / NotifyButton */}
            <div className="space-y-3">
              {isOutOfStock ? (
                <>
                  <p className="text-red-600 font-bold text-sm mb-2">⚠️ {t("notAvailableMessage")}</p>
                  <NotifyButton productId={product.id} />
                </>
              ) : (
                <>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`مرحبا، أهتم بمنتجك: ${product.name} بسعر ${product.wholesale_price} دج`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-green-600 text-white text-center py-3 rounded-lg hover:bg-green-700 transition-colors font-bold"
                  >
                    💬 {t("contactWhatsApp")}
                  </a>
                  <Link
                    href="/login"
                    className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition-colors font-bold"
                  >
                    ✉️ {t("contactSeller")}
                  </Link>
                </>
              )}
            </div>

            {/* معلومات إضافية */}
            <div className="mt-6 pt-6 border-t">
              <h3 className="font-bold text-gray-800 mb-3">{t("additionalInfo")}</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {product.wilaya && (
                  <li className="flex items-center gap-2">
                    <span className="text-green-600">✓</span>
                    <span>📍 الولاية: <strong>{product.wilaya}</strong></span>
                  </li>
                )}
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span>{t("minOrder")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span>{t("delivery")}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-600">✓</span>
                  <span>{t("quality")}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* منتجات مشابهة (يمكن تطويرها لاحقاً) */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">{t("relatedProducts")}</h2>
        <p className="text-gray-600">{t("comingSoon")}</p>
      </section>
    </div>
  );
}