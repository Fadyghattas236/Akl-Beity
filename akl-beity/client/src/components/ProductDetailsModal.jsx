/* eslint-disable react/prop-types */
import { motion, AnimatePresence } from "framer-motion";

const ProductDetailsModal = ({ isOpen, onClose, dish, addToCart }) => {
  // لو مفيش أكلة مختارة، ميعرضش حاجة
  if (!dish) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* الخلفية المظلمة مع تأثير البلور */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* محتوى النافذة - الـ Modal */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
            dir="rtl"
          >
            {/* زر الإغلاق */}
            <button 
              onClick={onClose}
              className="absolute top-4 left-4 z-10 bg-white/80 backdrop-blur-md p-2 rounded-full shadow-lg hover:bg-orange-500 hover:text-white transition-all"
            >
              ✕
            </button>

            {/* الجانب الأيمن: صورة الأكلة */}
            <div className="w-full md:w-1/2 h-64 md:h-auto relative">
              <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                ⭐ {dish.rating || '4.9'}
              </div>
            </div>

            {/* الجانب الأيسر: التفاصيل الديناميكية */}
            <div className="p-8 md:w-1/2 overflow-y-auto max-h-[80vh] flex flex-col">
              <h2 className="text-3xl font-black text-gray-900 mb-2">{dish.name}</h2>
              <p className="text-gray-500 font-medium mb-4">من مطبخ: <span className="text-orange-600 font-bold">{dish.cook}</span></p>
              
              {/* التعديل 1: سر الخلطة (ديناميكي) */}
              <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 mb-6">
                <p className="text-sm text-orange-800 leading-relaxed font-bold">
                  ✨ <span className="underline">سر الأكلة:</span> {dish.chefSecret || "خلطة بيتي سرية معمولة بحب ونضافة مخصوص عشانك!"}
                </p>
              </div>

              {/* التعديل 2: مقياس الشطة (ديناميكي بناءً على spicyLevel) */}
              <div className="mb-6">
                <p className="text-sm font-black text-gray-700 mb-3">درجة الشطة : 🌶️</p>
                <div className="flex gap-2">
                  {[1, 2, 3].map((level) => (
                    <div 
                      key={level} 
                      className={`flex-1 h-2 rounded-full transition-colors duration-500 ${
                        level <= (dish.spicyLevel || 1) ? 'bg-orange-500' : 'bg-gray-200'
                      }`} 
                    />
                  ))}
                </div>
                <p className="text-[10px] text-gray-400 mt-2">
                  {dish.spicyLevel === 3 ? "نار! (لعشاق الشطة)" : dish.spicyLevel === 2 ? "مشطشط وسط (متوازن)" : "بارد (مناسب للجميع)"}
                </p>
              </div>

              {/* التعديل 3: الوقت المتوقع (ديناميكي) */}
              <div className="flex items-center gap-3 mb-8 text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                <span className="text-xl">⏱️</span>
                <span className="text-xs font-bold">تتحضر طازة في خلال: <span className="text-gray-900">{dish.prepTime || "60 دقيقة"}</span></span>
              </div>

              {/* السعر وزر الطلب في الأسفل */}
              <div className="mt-auto flex items-center justify-between gap-4">
                <div className="text-right">
                  <p className="text-gray-400 text-xs font-bold">السعر</p>
                  <p className="text-2xl font-black text-orange-600 leading-none">{dish.price} ج.م</p>
                </div>
                <button 
                  onClick={() => { addToCart(dish); onClose(); }}
                  className="flex-1 bg-orange-500 text-white py-4 rounded-2xl font-black text-sm shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all active:scale-95"
                >
                  أضف للسلة
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProductDetailsModal;