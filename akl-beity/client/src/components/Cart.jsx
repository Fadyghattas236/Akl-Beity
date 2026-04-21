/* eslint-disable react/prop-types */
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Plus, Minus, X } from "lucide-react";

const Cart = ({ isCartOpen, setIsCartOpen, cartItems, updateQty, removeItem }) => {
  // حساب الإجمالي
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-[110]">
          {/* الطبقة الشفافة (Overlay) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* لوحة السلة (Cart Panel) */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4 }}
            className="absolute left-0 top-0 h-full w-full md:w-[400px] bg-white shadow-2xl p-6 flex flex-col text-right"
          >
            {/* الهيدر */}
            <div className="flex justify-between items-center mb-8 border-b pb-4">
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} className="text-gray-400" />
              </button>
              <span className="text-xl font-bold text-gray-800">
                سلة الطلبات ({cartItems.length})
              </span>
            </div>

            {/* قائمة الأكلات في السلة */}
            <div className="flex-1 overflow-y-auto space-y-4 no-scrollbar pr-1">
              <AnimatePresence mode="popLayout">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex gap-4 items-center bg-gray-50 p-4 rounded-2xl border border-gray-100 shadow-sm"
                  >
                    {/* صورة المنتج */}
                    <img src={item.image} className="w-16 h-16 rounded-xl object-cover shadow-sm" alt={item.name} />
                    
                    {/* تفاصيل المنتج */}
                    <div className="flex-1 flex flex-col gap-1">
                      <h4 className="font-bold text-gray-800 text-sm">{item.name}</h4>
                      <span className="text-orange-600 font-black text-base">
                        {item.price * item.qty} ج.م
                      </span>
                      
                      {/* 🗑️ زرار الحذف الجديد بالكلمة */}
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="flex items-center gap-1.5 text-red-500 hover:text-red-700 transition-colors mt-1 w-fit group"
                      >
                        <Trash2 size={14} className="group-hover:shake" />
                        <span className="text-[10px] font-bold">حذف المنتج</span>
                      </button>
                    </div>

                    {/* أزرار التحكم في الكمية */}
                    <div className="flex flex-col items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
                      <button 
                        onClick={() => updateQty(item.id, 1)} 
                        className="p-1 hover:bg-orange-50 rounded-lg text-orange-600 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                      
                      <span className="font-bold text-sm text-gray-700 min-w-[20px] text-center">
                        {item.qty}
                      </span>
                      
                      <button 
                        onClick={() => updateQty(item.id, -1)} 
                        className="p-1 hover:bg-orange-50 rounded-lg text-gray-300 hover:text-orange-600 transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {cartItems.length === 0 && (
                <div className="flex flex-col items-center justify-center mt-20 opacity-40">
                  <span className="text-6xl mb-4">🥗</span>
                  <p className="text-center text-gray-800 font-bold">السلة فاضية.. جرب أكلنا!</p>
                </div>
              )}
            </div>

            {/* الفوتر - الإجمالي والتشيك أوت */}
            {cartItems.length > 0 && (
              <div className="mt-auto border-t pt-6 space-y-4">
                <div className="flex justify-between items-center px-2">
                  <span className="text-2xl font-black text-orange-600">{totalPrice} ج.م</span>
                  <span className="text-gray-500 font-bold">إجمالي الحساب</span>
                </div>
                
                <button className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-100 hover:bg-orange-600 active:scale-95 transition-all flex items-center justify-center gap-2">
                  <span>تأكيد الأوردر</span>
                  <span className="bg-white/20 px-2 py-0.5 rounded-lg text-xs">({totalPrice} ج.م)</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Cart;