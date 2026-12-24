import Link from "next/link";
import SmartImage from "./SmartImage";

export default function ProductCard({ product }) {
  const profit = product.retail_price - product.wholesale_price;
  const hasImage = product.images && product.images.length > 0;

  return (
    <Link href={`/products/${product.id}`} className="block group">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 h-full flex flex-col border border-gray-100 overflow-hidden hover:-translate-y-1">
        {/* صورة المنتج */}
        <div className="relative h-52 overflow-hidden bg-gray-50">
          {hasImage ? (
            <SmartImage
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full"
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
        </div>

        {/* تفاصيل المنتج */}
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-bold text-gray-800 text-lg mb-2 group-hover:text-blue-600 transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-gray-500 text-sm mb-4 line-clamp-2 flex-1 leading-relaxed">
            {product.description || "منتج عالي الجودة من مقاول ذاتي موثوق"}
          </p>

          {/* الأسعار */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 mb-3">
            <div className="flex justify-between items-center mb-2 pb-2 border-b border-blue-100">
              <span className="text-xs text-gray-600 font-medium">سعر الجملة</span>
              <span className="font-bold text-green-600 text-lg">
                {product.wholesale_price?.toLocaleString()} <span className="text-xs">دج</span>
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600 font-medium">سعر التجزئة</span>
              <span className="font-bold text-blue-600">
                {product.retail_price?.toLocaleString()} <span className="text-xs">دج</span>
              </span>
            </div>
          </div>

          {/* المخزون والحالة */}
          <div className="flex justify-between items-center text-xs pt-3 border-t border-gray-100">
            <span className="flex items-center gap-1.5 text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              {product.stock_quantity} قطعة
            </span>
            <span className={`px-2.5 py-1 rounded-full font-bold ${
              product.is_available
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}>
              {product.is_available ? "✓ متاح" : "✗ نفد"}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}