"use client";

import { useEffect, useState } from "react";
import { fetchProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";
import DZFlag from "@/components/DZFlag";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

export default function Home() {
  const t = useTranslations();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        setError(t("home.latestProducts.error"));
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [t]);

  return (
    <div>
      {/* البانر الرئيسي */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-cyan-600 to-green-600 text-white py-20 px-4">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <circle cx="10" cy="20" r="15" fill="white" />
            <circle cx="90" cy="80" r="20" fill="white" />
            <circle cx="50" cy="50" r="10" fill="white" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold mb-6">
            <DZFlag size={18} />
            <span>{t("home.hero.badge")}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {t("home.hero.title")}
            <br />
            <span className="text-yellow-300">{t("home.hero.subtitle")}</span>
          </h1>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto leading-relaxed">
            {t("home.hero.description")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-blue-700 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-all hover:shadow-2xl hover:-translate-y-1"
            >
              {t("home.hero.browseProducts")}
            </Link>
            <Link
              href="/register"
              className="bg-blue-800/50 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold hover:bg-blue-800 transition-all border-2 border-white/30 hover:shadow-2xl hover:-translate-y-1"
            >
              {t("home.hero.joinNow")}
            </Link>
          </div>
        </div>
      </section>

      {/* إحصائيات سريعة */}
      <section className="bg-white py-8 border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">{products.length}+</div>
              <div className="text-gray-600 text-sm">{t("home.stats.products")}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">58</div>
              <div className="text-gray-600 text-sm">{t("home.stats.wilayas")}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">100+</div>
              <div className="text-gray-600 text-sm">{t("home.stats.sellers")}</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">1000+</div>
              <div className="text-gray-600 text-sm">{t("home.stats.transactions")}</div>
            </div>
          </div>
        </div>
      </section>

      {/* قسم المنتجات */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{t("home.latestProducts.title")}</h2>
            <p className="text-gray-600">{t("home.latestProducts.description")}</p>
          </div>
          <Link href="/products" className="hidden md:block text-blue-600 hover:text-blue-700 font-bold">
            {t("home.latestProducts.viewAll")} ←
          </Link>
        </div>

        {loading && (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
            <p className="text-gray-600">{t("home.latestProducts.loading")}</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg text-center">
            <p className="font-bold mb-2">⚠️ {t("home.latestProducts.error")}</p>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl">
            <h3 className="text-xl font-bold text-gray-700 mb-2">{t("home.latestProducts.noProducts")}</h3>
            <p className="text-gray-600 mb-4">{t("home.latestProducts.beFirst")}</p>
            <Link href="/add-product" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 inline-block">
              {t("home.latestProducts.addProduct")}
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* قسم المميزات */}
      <section className="bg-white py-16 border-t">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-14">
           {t.rich("home.features.title", { brand: (chunks) => <span className="text-blue-600">{chunks}</span>,})}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">{t("home.features.security.title")}</h3>
              <p className="text-gray-600">{t("home.features.security.description")}</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.675.335a18.522 18.522 0 005.223-5.219c.537-.894.365-1.975-.334-2.675L11.25 3.66A2.253 2.253 0 009.568 3z" />
                  <circle cx="8.25" cy="8.25" r="1.5" fill="currentColor" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">{t("home.features.wholesale.title")}</h3>
              <p className="text-gray-600">{t("home.features.wholesale.description")}</p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-teal-700 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677c.153.97.475 1.907.96 2.778M12 14.25h2.25" />
                </svg>
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-800">{t("home.features.delivery.title")}</h3>
              <p className="text-gray-600">{t("home.features.delivery.description")}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}