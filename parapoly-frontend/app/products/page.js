"use client";

import { useEffect, useState } from "react";
import { fetchProducts } from "@/lib/api";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, []);

  // استخراج الفئات الفريدة من المنتجات
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

  // تطبيق جميع الفلاتر
  const filteredProducts = products.filter(p => {
    // فلتر البحث النصي
    const matchesSearch = 
      p.name?.toLowerCase().includes(filter.toLowerCase()) ||
      p.category?.toLowerCase().includes(filter.toLowerCase());

    // فلتر الفئة
    const matchesCategory = !selectedCategory || p.category === selectedCategory;

    // فلتر السعر الأدنى
    const matchesMinPrice = !minPrice || p.wholesale_price >= parseFloat(minPrice);

    // فلتر السعر الأقصى
    const matchesMaxPrice = !maxPrice || p.wholesale_price <= parseFloat(maxPrice);

    return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
  });

  // إعادة تعيين جميع الفلاتر
  function resetFilters() {
    setFilter("");
    setSelectedCategory("");
    setMinPrice("");
    setMaxPrice("");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">جميع المنتجات</h1>
        <p className="text-gray-600">تصفح جميع المنتجات المتاحة على المنصة</p>
      </div>

      {/* شريط البحث والفلترة */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* البحث النصي */}
          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              🔍 البحث
            </label>
            <input
              type="text"
              placeholder="ابحث عن منتج أو فئة..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* فلتر الفئة */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              📂 الفئة
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white"
            >
              <option value="">جميع الفئات</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* فلتر السعر */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              💰 السعر (دج)
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="من"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
              <input
                type="number"
                placeholder="إلى"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </div>

        {/* زر إعادة التعيين وعدد النتائج */}
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100">
          <button
            onClick={resetFilters}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium"
          >
            🔄 إعادة تعيين الفلاتر
          </button>
          <span className="text-sm text-gray-600">
            {filteredProducts.length} منتج
          </span>
        </div>
      </div>

      {/* عرض المنتجات */}
      {loading ? (
        <div className="text-center py-16">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl">
          <svg className="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <p className="text-gray-600 text-lg">لا توجد منتجات مطابقة للبحث</p>
          <button
            onClick={resetFilters}
            className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
          >
            إعادة تعيين الفلاتر
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}