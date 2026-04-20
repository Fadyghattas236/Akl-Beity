/* eslint-disable react/prop-types */
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus } from "lucide-react";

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
            className="absolute left-0 top-0 h-full w-full md:w-[380px] bg-white shadow-2xl p-6 flex flex-col text-right"
          >
            {/* الهيدر */}
            <div className="flex justify-between items-center mb-8 border-b pb-4">
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X size={24} className="text-gray-400" />
              </button>
              <span className="text-xl font-bold text-gray-800">
                سلة الطلبات ({cartItems.length})
              </span>
            </div>

            {/* قائمة الأكلات في السلة */}
            <div className="flex-1 overflow-y-auto space-y-4 no-scrollbar">
              <AnimatePresence mode="popLayout">
                {cartItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex gap-3 items-center bg-gray-50 p-3 rounded-2xl relative group"
                  >
                    <button
                      onClick={() => removeItem(item.id)}
                      className="absolute -right-2 -top-2 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 z-10"
                    >
                      <X size={12} />
                    </button>
                    <img src={item.image} className="w-14 h-14 rounded-xl object-cover" alt={item.name} />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800 text-xs">{item.name}</h4>
                      <span className="text-orange-600 font-black text-sm">
                        {item.price * item.qty} ج.م
                      </span>
                    </div>
                    {/* أزرار التحكم في الكمية */}
                    <div className="flex flex-col items-center gap-1 bg-white border rounded-lg p-1">
                      <button onClick={() => updateQty(item.id, 1)} className="text-orange-500">
                        <Plus size={12} />
                      </button>
                      <span className="font-bold text-xs">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, -1)} className="text-gray-300">
                        <Minus size={12} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {cartItems.length === 0 && (
                <p className="text-center text-gray-400 mt-20">السلة فاضية.. جرب أكلنا! 🥗</p>
              )}
            </div>

            {/* الفوتر - الإجمالي والتشيك أوت */}
            {cartItems.length > 0 && (
              <div className="mt-auto border-t pt-6">
                <div className="flex justify-between items-center mb-4 px-2">
                  <span className="text-2xl font-black text-orange-600">{totalPrice} ج.م</span>
                  <span className="text-gray-500 font-bold">الإجمالي</span>
                </div>
                <button className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg hover:bg-orange-600 active:scale-95 transition-all">
                  تأكيد الأوردر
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