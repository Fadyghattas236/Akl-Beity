/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from 'react-hot-toast';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Autoplay, Pagination } from 'swiper/modules';

// ستايلات Swiper
import 'swiper/css';
import 'swiper/css/effect-cards';

// --- الاستيراد من الملفات الخارجية ---
import { categories, popularDishes } from "./data/data";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CategoryItem from "./components/CategoryItem";
import Cart from "./components/Cart"; 
import Footer from "./components/Footer";
import Kitchens from "./components/Kitchens"; // السيكشن الجديد

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentDishIndex, setCurrentDishIndex] = useState(0);

  // 1. تبديل الأطباق تلقائياً في الهيرو
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDishIndex((prev) => (prev + 1) % popularDishes.slice(0, 4).length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 2. إدارة السلة (LocalStorage)
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("akl_beity_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("akl_beity_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // 3. البحث الذكي
  useEffect(() => {
    if (searchTerm.trim() !== "") {
      setSelectedCategory("all");
    }
  }, [searchTerm]);

  const filteredDishes = popularDishes.filter(dish => {
    const searchTermClean = searchTerm.toLowerCase().trim();
    const matchesSearch = dish.name.toLowerCase().includes(searchTermClean);
    const matchesCategory = searchTermClean !== "" ? true : (selectedCategory === "all" || dish.category === selectedCategory);
    return matchesSearch && matchesCategory;
  });

  // --- وظائف السلة ---
  const addToCart = (dish) => {
    setCartItems((prev) => {
      const isExist = prev.find((item) => item.id === dish.id);
      if (isExist) {
        return prev.map((item) => item.id === dish.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...dish, qty: 1 }];
    });

    toast.custom((t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-white shadow-2xl rounded-2xl pointer-events-auto flex ring-1 ring-black ring-opacity-5`} dir="rtl">
        <div className="flex-1 w-0 p-4 text-right">
          <div className="flex items-start">
            <img className="h-12 w-12 rounded-xl object-cover shadow-sm" src={dish.image} alt="" />
            <div className="mr-3 flex-1">
              <p className="text-sm font-bold text-gray-900">إضافة ممتازة! ✅</p>
              <p className="mt-1 text-xs text-gray-500">ضفنا <span className="font-bold text-orange-600">{dish.name}</span> لسلتك.</p>
            </div>
          </div>
        </div>
        <div className="flex border-r border-gray-100">
          <button onClick={() => { setIsCartOpen(true); toast.dismiss(t.id); }} className="w-full border border-transparent rounded-none rounded-l-2xl p-4 text-sm font-bold text-orange-600 hover:bg-orange-50 transition-colors">عرض السلة</button>
        </div>
      </div>
    ), { duration: 3000 });
  };

  const removeItem = (id) => setCartItems((prev) => prev.filter((item) => item.id !== id));
  
  const updateQty = (id, delta) => {
    setCartItems((prev) => prev.map((item) => {
      if (item.id === id) {
        const newQty = item.qty + delta;
        return newQty < 1 ? null : { ...item, qty: newQty };
      }
      return item;
    }).filter(Boolean));
  };

  return (
    <div className="min-h-screen bg-white font-sans text-right overflow-x-hidden" dir="rtl">
      <Toaster position="bottom-center" />
      <Navbar cartCount={cartItems.length} setIsCartOpen={setIsCartOpen} searchTerm={searchTerm} setSearchTerm={setSearchTerm} filteredDishes={filteredDishes} />

      {/* --- 1. الـ Hero Section (Side-by-Side Design) --- */}
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* الجانب الأيمن: المحتوى النصي */}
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
              </span> 🍽️
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-gray-600 text-lg md:text-xl max-w-xl font-medium leading-relaxed mb-10"
            >
              أول منصة بتجمع أشطر ستات البيوت في منطقتك. استمتع بطعم زمان النضيف، السخن، والمعمول بحب حقيقي.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button className="bg-orange-500 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-orange-100 hover:bg-orange-600 hover:-translate-y-1 transition-all">
                اطلب أكلك دلوقتي 🚀
              </button>
              <button className="bg-gray-50 text-gray-700 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all border border-gray-100">
                تصفح القائمة
              </button>
            </motion.div>
          </div>

          {/* الجانب الأيسر: الطبق المتغير */}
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
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-4/5 h-10 bg-black/5 blur-2xl rounded-[100%]"></div>
                </motion.div>
              </AnimatePresence>

              <motion.span animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -top-5 -right-5 text-5xl">🌿</motion.span>
              <motion.span animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute -bottom-5 -left-5 text-5xl">🍅</motion.span>
            </div>
          </div>
        </div>
      </section>

      {/* --- 2. سيكشن المطابخ (Kitchens Section) --- */}
      {/* ضفناه هنا عشان اليوزر يعرف "مين اللي بيطبخ" قبل ما يشوف المنيو */}
      <Kitchens />

      {/* --- 3. سيكشن الأقسام (Categories) --- */}
      <section className="mt-10 px-4 md:px-20">
        <div className="flex justify-between items-center mb-10 max-w-6xl mx-auto">
          <h3 className="text-2xl font-extrabold text-gray-800">الأقسام الأكثر طلباً</h3>
          <button className="text-orange-500 font-bold bg-orange-50 px-6 py-2 rounded-full hover:bg-orange-100 transition-colors">عرض الكل</button>
        </div>
        <div className="flex flex-row-reverse justify-center gap-6 md:gap-12 overflow-x-auto pb-8 pt-6 px-4 no-scrollbar">
          {categories.map((cat, index) => (
            <CategoryItem key={cat.id} cat={cat} index={index} setSelectedCategory={setSelectedCategory} activeCategory={selectedCategory} />
          ))}
        </div>
      </section>

      {/* --- 4. شبكة الأطباق الشعبية (Popular Dishes Grid) --- */}
      <section className="mt-10 px-4 md:px-20 mb-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDishes.length > 0 ? (
              filteredDishes.map((dish, index) => <ProductCard key={dish.id} dish={dish} index={index} addToCart={addToCart} />)
            ) : (
              <div className="col-span-full text-center py-24 bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
                <div className="text-6xl mb-6">🔍</div>
                <h3 className="text-2xl font-bold text-gray-800">ملقناش الأكلة دي..</h3>
                <p className="text-gray-400 mt-2 font-medium">جرب تدور بكلمة تانية أو غير القسم المختار</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
      <Cart isCartOpen={isCartOpen} setIsCartOpen={setIsCartOpen} cartItems={cartItems} updateQty={updateQty} removeItem={removeItem} />
    </div>
  );
}

export default App;