import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext"; // الربط بالسلة

const CartSidebar = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* الخلفية المظلمة */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[150]"
          />

          {/* لوحة السلة */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-[200] flex flex-col"
            dir="rtl"
          >
            {/* الهيدر */}
            <div className="p-6 border-b flex items-center justify-between">
              <h2 className="text-xl font-black flex items-center gap-2">
                <ShoppingBag className="text-orange-500" /> سلة الطلبات
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={24} />
              </button>
            </div>

            {/* قائمة المنتجات */}
            <div className="flex-1 overflow-y-auto p-6">
              {cartItems.length === 0 ? (
                <div className="text-center mt-20 text-gray-400">السلة لسه فاضية يا فادي..</div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 mb-6 items-center">
                    <img src={item.image} className="w-16 h-16 rounded-xl object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-sm">{item.name}</h4>
                      <p className="text-orange-600 font-bold">{item.price} ج.م</p>
                      <p className="text-xs text-gray-400">الكمية: {item.quantity}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500">
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* المجموع */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t bg-gray-50">
                <div className="flex justify-between mb-4">
                  <span className="font-bold">الإجمالي:</span>
                  <span className="text-xl font-black">{totalPrice} ج.م</span>
                </div>
                <button className="w-full bg-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg">
                  تأكيد الطلب
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartSidebar;