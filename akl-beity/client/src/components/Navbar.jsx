/* eslint-disable react/prop-types */
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Search, UtensilsCrossed, X } from "lucide-react";

const Navbar = ({
  cartCount,
  setIsCartOpen,
  searchTerm,
  setSearchTerm,
  filteredDishes,
}) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 w-full flex items-center justify-between px-8 py-4 bg-white/80 backdrop-blur-md shadow-sm z-[100]"
    >
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="bg-orange-500 p-2 rounded-lg text-white">
          <UtensilsCrossed size={24} />
        </div>
        <span className="text-2xl font-bold text-gray-800">أكل بيتي</span>
      </div>

      {/* Search Bar - ملاحظة: dir="rtl" عشان التنسيق العربي */}
      <div
        className="hidden md:flex items-center bg-gray-100 px-4 py-1.5 rounded-full w-1/3 relative group border border-transparent focus-within:border-orange-200 focus-within:bg-white transition-all duration-300"
        dir="rtl"
      >
        {/* أيقونة البحث على اليمين في البداية */}
        <Search size={18} className="text-gray-400 ml-2" />

        <input
          type="text"
          placeholder="بتدور على أكلة إيه؟"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          // pr-2 للكتابة من اليمين، و pl-10 عشان نسيب مساحة لزرار الـ X على الشمال
          className="bg-transparent pr-2 pl-10 py-2 w-full outline-none text-sm text-gray-700"
        />

        {/* ❌ زرار المسح - منقول لليسار (left-2) عشان ما يغطيش الكتابة العربي */}
        <AnimatePresence>
          {searchTerm && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 45 }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8, rotate: 90 }}
              onClick={() => setSearchTerm("")}
              className="absolute left-2 p-1.5 bg-gray-200 hover:bg-orange-100 rounded-full cursor-pointer text-gray-500 hover:text-orange-600 transition-colors shadow-sm"
            >
              <X size={14} strokeWidth={3} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Suggestions List */}
        <AnimatePresence>
          {searchTerm && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full left-0 right-0 bg-white shadow-2xl rounded-2xl mt-3 py-2 border border-gray-100 z-50 overflow-hidden text-right"
            >
              {filteredDishes && filteredDishes.length > 0 ? (
                filteredDishes.map((dish) => (
                  <div
                    key={dish.id}
                    onClick={() => setSearchTerm(dish.name)}
                    className="px-5 py-3 hover:bg-orange-50 cursor-pointer flex items-center justify-between transition-colors border-b border-gray-50 last:border-0"
                  >
                    <span className="text-gray-700 font-medium">
                      {dish.name}
                    </span>
                    <span className="text-orange-500 text-xs font-bold bg-orange-50 px-2 py-1 rounded-lg">
                      {dish.price} ج.م
                    </span>
                  </div>
                ))
              ) : (
                <div className="px-5 py-4 text-gray-400 text-sm italic flex items-center gap-2">
                  <span>🔎</span> ملقناش أكلة بالاسم ده..
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Cart & Login */}
      <div className="flex items-center gap-6">
        <motion.div
          onClick={() => setIsCartOpen(true)}
          className="relative cursor-pointer"
          key={cartCount} // الـ key ده مهم عشان يخلي الأنيميشن يشتغل كل ما الرقم يتغير
          initial={{ scale: 1 }}
          animate={{ scale: [1, 1.3, 1] }} // تكبر وتصغر بسرعة
          transition={{ duration: 0.3 }}
        >
          <ShoppingCart className="text-gray-700" />
          {cartCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] px-1.5 rounded-full font-bold border-2 border-white"
            >
              {cartCount}
            </motion.span>
          )}
        </motion.div>

        <button className="bg-orange-500 hover:bg-orange-600 shadow-md hover:shadow-orange-200 text-white px-7 py-2.5 rounded-full font-bold transition-all transform active:scale-95">
          دخول
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
