import { Link } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";

export default async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");

  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* الشعار والوصف */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <h2 className="text-2xl font-bold">Parapoly</h2>
            </div>
            <p className="text-gray-400 leading-relaxed">
              {t("description")}
            </p>
          </div>

          {/* روابط سريعة */}
          <div>
            <h3 className="font-bold mb-4 text-lg">{t("quickLinks")}</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white transition-colors">{nav("home")}</Link></li>
              <li><Link href="/products" className="text-gray-400 hover:text-white transition-colors">{nav("products")}</Link></li>
              <li><Link href="/add-product" className="text-gray-400 hover:text-white transition-colors">{nav("addProduct")}</Link></li>
              <li><Link href="/login" className="text-gray-400 hover:text-white transition-colors">{nav("login")}</Link></li>
            </ul>
          </div>

          {/* تواصل */}
          <div>
            <h3 className="font-bold mb-4 text-lg">{t("contact")}</h3>
            <ul className="space-y-2 text-gray-400">
              <li>📧 contact@parapoly.dz</li>
              <li>📱 0550 123 456</li>
              <li>📍 الجزائر العاصمة</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© 2026 Parapoly. {t("rights")}</p>
        </div>
      </div>
    </footer>
  );
}