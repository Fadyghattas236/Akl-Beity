/* eslint-disable react/prop-types */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { categories, popularDishes } from "../data/data";

// استيراد السكاشن
import Kitchens from "../components/Kitchens";
import CategoryItem from "../components/CategoryItem";
import ProductCard from "../components/ProductCard";

const Home = ({ 
  searchTerm, 
  openDishDetails, 
  addToCart, 
  filteredDishes, 
  selectedCategory, 
  setSelectedCategory 
}) => {
  
  const [currentDishIndex, setCurrentDishIndex] = useState(0);

  // 1. تبديل الأطباق تلقائياً في الهيرو (عشان يفضل الأنميشن شغال)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDishIndex((prev) => (prev + 1) % popularDishes.slice(0, 4).length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* --- 1. الهيرو سيكشن (أهلاً بيك مع الأنميشن) --- */}
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10 text-right order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-orange-50 text-orange-600 rounded-full text-sm font-bold border border-orange-100"
            >
              🏡 أكل بيتي أصلي من جيرانك
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-6"
            >
              أكل أمك، <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                في أي وقت تحبه
              </span>{" "}
              🍽️
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-gray-600 text-lg md:text-xl max-w-xl font-medium leading-relaxed mb-10"
            >
              أول منصة بتجمع أشطر ستات البيوت في منطقتك. استمتع بطعم زمان النضيف،
              السخن، والمعمول بحب حقيقي.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="bg-orange-500 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-orange-100 hover:bg-orange-600 hover:-translate-y-1 transition-all">
                اطلب دلوقتي 🚀
              </button>
              <button className="bg-gray-50 text-gray-700 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all border border-gray-100">
                تصفح القائمة
              </button>
            </motion.div>
          </div>

          {/* صور الأطباق اللي بتلف */}
          <div className="relative order-1 lg:order-2 flex justify-center items-center">
            <div className="absolute inset-0 bg-orange-100/30 blur-[100px] rounded-full -z-10"></div>
            <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentDishIndex}
                  initial={{ opacity: 0, scale: 0.8, rotate: -15 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 1.1, rotate: 15 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="absolute inset-0"
                >
                  <motion.img
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    src={popularDishes[currentDishIndex]?.image}
                    className="w-full h-full object-cover rounded-full border-[15px] border-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. سيكشن المطابخ --- */}
      <Kitchens />

      {/* --- 3. الأقسام (Categories) --- */}
      <section className="mt-10 px-4 md:px-20">
        <div className="flex justify-between items-center mb-10 max-w-6xl mx-auto">
          <h3 className="text-2xl font-extrabold text-gray-800">
            الأقسام الأكثر طلباً
          </h3>
          <button className="text-orange-500 font-bold bg-orange-50 px-6 py-2 rounded-full hover:bg-orange-100 transition-colors">
            عرض الكل
          </button>
        </div>
        <div className="flex flex-row-reverse justify-center gap-6 md:gap-12 overflow-x-auto pb-8 pt-6 px-4 no-scrollbar">
          {categories.map((cat, index) => (
            <CategoryItem
              key={cat.id}
              cat={cat}
              index={index}
              setSelectedCategory={setSelectedCategory}
              activeCategory={selectedCategory}
            />
          ))}
        </div>
      </section>

      {/* --- 4. شبكة المنتجات (Products Grid) --- */}
      <section className="mt-10 px-4 md:px-20 mb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDishes.length > 0 ? (
              filteredDishes.map((dish, index) => (
                <ProductCard
                  key={dish.id}
                  dish={dish}
                  index={index}
                  addToCart={addToCart} // <--- دي اللي كانت ناقصة عشان الزرار يشتغل
                  onCardClick={() => openDishDetails(dish)}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-24 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-2xl font-bold text-gray-800">
                  ملقناش الأكلة دي..
                </h3>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;