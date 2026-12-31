"use client";

import { useEffect, useState } from "react";
import { fetchCurrentUser, fetchMyProducts, clearToken } from "@/lib/api";
import { useRouter } from "@/i18n/routing";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import SmartImage from "@/components/SmartImage";

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  useEffect(() => {
    async function loadData() {
      try {
        const [userData, productsData] = await Promise.all([
          fetchCurrentUser(),
          fetchMyProducts(),
        ]);
        setUser(userData);
        setProducts(productsData);
      } catch (err) {
        setError(err.message);
        // إذا لم يكن مسجلاً، أعد التوجيه
        if (err.message.includes("تسجيل") || err.message.includes("login")) {
          router.push("/login");
        }
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [router]);

  function handleLogout() {
    clearToken();
    router.push("/");
  }

  function getRoleLabel(role) {
    if (role === "seller") return t("seller");
    if (role === "admin") return t("admin");
    return t("buyer");
  }

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-gray-600">{t("loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* رأس لوحة التحكم */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white mb-8 shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-1">
              {t.rich("welcome", {
                name: () => user?.full_name || t("contractor"),
              })} 👋
            </h1>
            <p className="text-blue-100">
              {user?.wilaya} • {getRoleLabel(user?.role)}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/add-product"
              className="bg-white text-blue-700 px-5 py-2.5 rounded-xl font-bold hover:bg-blue-50 transition-all"
            >
              + {t("addProduct")}
            </Link>
            <button
              onClick={handleLogout}
              className="bg-blue-800/40 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-800/60 transition-all"
            >
              {t("logout")}
            </button>
          </div>
        </div>
      </div>

      {/* إحصائيات البائع */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-blue-600">{products.length}</div>
          <div className="text-gray-600 text-sm mt-1">{t("myProducts")}</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-green-600">
            {products.reduce((sum, p) => sum + p.stock_quantity, 0)}
          </div>
          <div className="text-gray-600 text-sm mt-1">{t("piecesAvailable")}</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-cyan-600">
            {products.filter((p) => p.is_available).length}
          </div>
          <div className="text-gray-600 text-sm mt-1">{t("productsAvailable")}</div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
          <div className="text-3xl font-bold text-purple-600">
            {user?.is_verified ? "✅" : "⏳"}
          </div>
          <div className="text-gray-600 text-sm mt-1">{t("verificationStatus")}</div>
        </div>
      </div>

      {/* قائمة منتجاتي */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">{t("myProducts")}</h2>
          <span className="text-sm text-gray-500">
            {products.length} {t("productCount", { count: products.length })}
          </span>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 text-sm">
            {error}
          </div>
        )}

        {products.length === 0 && !error ? (
          <div className="text-center py-16">
            <svg className="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <h3 className="text-lg font-bold text-gray-700 mb-2">{t("noProducts")}</h3>
            <p className="text-gray-500 mb-4">{t("noProductsDesc")}</p>
            <Link
              href="/add-product"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-xl hover:bg-blue-700 inline-block font-bold"
            >
              {t("addFirstProduct")}
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {products.map((product) => (
              <div
                key={product.id}
                className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                  {product.images && product.images.length > 0 ? (
                    <SmartImage src={product.images[0]} alt={product.name} className="w-full h-full" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                      {t("noImage")}
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${product.id}`}
                    className="font-bold text-gray-800 hover:text-blue-600 transition-colors block truncate"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {product.category || t("noCategory")} • {t("stock", { count: product.stock_quantity })}
                  </p>
                </div>

                <div className="text-left shrink-0">
                  <div className="text-green-600 font-bold">
                    {product.wholesale_price.toLocaleString()} دج
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                    product.is_available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {product.is_available ? t("available") : t("outOfStock")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}