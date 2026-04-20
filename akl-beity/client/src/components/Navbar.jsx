/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { ShoppingCart, Search, UtensilsCrossed } from "lucide-react";

// ضفنا filteredDishes هنا في الـ Props
const Navbar = ({ cartCount, setIsCartOpen, searchTerm, setSearchTerm, filteredDishes }) => {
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

      {/* Search Bar - ضفنا relative هنا عشان الـ Suggestions تظبط */}
      <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full w-1/3 relative">
        <Search size={18} className="text-gray-400" />
        <input
          type="text"
          placeholder="بتدور على أكلة إيه؟"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent pr-4 pl-4 py-2 w-full outline-none text-sm text-gray-700"
        />

        {/* Suggestions List */}
        {searchTerm && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-xl rounded-2xl mt-2 py-2 border border-gray-100 z-50 overflow-hidden text-right">
            {filteredDishes && filteredDishes.length > 0 ? (
              filteredDishes.map((dish) => (
                <div
                  key={dish.id}
                  onClick={() => setSearchTerm(dish.name)}
                  className="px-4 py-3 hover:bg-orange-50 cursor-pointer flex items-center justify-between transition-colors border-b border-gray-50 last:border-0"
                >
                  <span className="text-gray-700 font-medium">{dish.name}</span>
                  <span className="text-orange-500 text-xs font-bold">{dish.price} ج.م</span>
                </div>
              ))
            ) : (
              <div className="px-4 py-3 text-gray-400 text-sm italic">ملقناش أكلة بالاسم ده..</div>
            )}
          </div>
        )}
      </div>

      {/* Cart & Login */}
      <div className="flex items-center gap-6">
        <div
          onClick={() => setIsCartOpen(true)}
          className="relative cursor-pointer"
        >
          <ShoppingCart className="text-gray-700" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] px-1.5 rounded-full font-bold border-2 border-white">
              {cartCount}
            </span>
          )}
        </div>
        <button className="bg-orange-500 text-white px-5 py-2 rounded-full font-medium">
          دخول
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;