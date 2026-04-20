/* eslint-disable no-unused-vars */
import { UtensilsCrossed } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-12">
      <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-right">
        {/* معلومات المنصة */}
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2 mb-6">
            <div className="bg-orange-500 p-2 rounded-lg text-white">
              <UtensilsCrossed size={20} />
            </div>
            <span className="text-xl font-bold text-gray-800">أكل بيتي</span>
          </div>
          <p className="text-gray-500 leading-relaxed font-medium">
            أول منصة مصرية بتوصلك بـ ستات البيوت الشاطرين.
          </p>
        </div>

        {/* روابط سريعة */}
        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-gray-800 text-lg">روابط سريعة</h4>
          <ul className="text-gray-500 space-y-2 font-medium cursor-pointer">
            <li className="hover:text-orange-500">عن المنصة</li>
            <li className="hover:text-orange-500">تواصل معنا</li>
          </ul>
        </div>

        {/* الاشتراك في القائمة البريدية */}
        <div>
          <h4 className="font-bold text-gray-800 text-lg mb-4">خليك معانا</h4>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="إيميلك.." 
              className="bg-gray-100 border-none rounded-xl px-4 py-2 w-full text-right outline-none focus:ring-2 focus:ring-orange-500 transition-all" 
            />
            <button className="bg-gray-900 text-white px-4 py-2 rounded-xl font-bold hover:bg-gray-800 transition-colors">
              تم
            </button>
          </div>
        </div>
      </div>

      <div className="text-center text-gray-400 text-xs mt-16 font-bold">
        © {new Date().getFullYear()} أكل بيتي - جميع الحقوق محفوظة لـ فادي أشرف
      </div>
    </footer>
  );
};

export default Footer;