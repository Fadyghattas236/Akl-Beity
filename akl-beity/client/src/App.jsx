/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- الاستيراد من الملفات الخارجية ---
import { categories, popularDishes } from "./data/data";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CategoryItem from "./components/CategoryItem";
import Cart from "./components/Cart"; 
import Footer from "./components/Footer";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // حالة البحث
  const [selectedCategory, setSelectedCategory] = useState("all");

  // 1. قراءة السلة من ذاكرة المتصفح
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("akl_beity_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // 2. حفظ السلة عند كل تغيير
  useEffect(() => {
    localStorage.setItem("akl_beity_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // --- 3. منطق البحث الذكي (مهم جداً للاقتراحات) ---
  const filteredDishes = popularDishes.filter(dish => {
  const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase().trim());
  const matchesCategory = selectedCategory === "all" || dish.category === selectedCategory;
  return matchesSearch && matchesCategory;
});

  // --- وظائف السلة (Logic) ---
  const addToCart = (dish) => {
    setCartItems((prev) => {
      const isExist = prev.find((item) => item.id === dish.id);
      if (isExist) {
        return prev.map((item) =>
          item.id === dish.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...dish, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, delta) => {
    setCartItems((prev) => {
      return prev.map((item) => {
        if (item.id === id) {
          const newQty = item.qty + delta;
          if (newQty < 1) {
            removeItem(id);
            return null;
          }
          return { ...item, qty: newQty };
        }
        return item;
      }).filter(Boolean);
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-right overflow-x-hidden" dir="rtl">
      
      {/* 1. Navbar - باعتين له filteredDishes عشان يظهر الاقتراحات */}
      <Navbar 
        cartCount={cartItems.length} 
        setIsCartOpen={setIsCartOpen} 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        filteredDishes={filteredDishes} 
      />

      {/* 2. Hero Section */}
      <section className="pt-32 pb-16 text-center px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold text-gray-900 leading-tight"
        >
          أكل أمك، <span className="text-orange-500">من إيدين جيرانك</span> 🏡
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-500 mt-6 text-xl max-w-2xl mx-auto font-medium"
        >
          أول منصة بتجمع أحسن ستات بيوت في مصر عشان يوصلك أكل نضيف، سخن، ومعمول بحب.
        </motion.p>
      </section>

      {/* 3. Categories */}
      <section className="mt-20 px-4 md:px-20 relative">
  <div className="flex justify-between items-center mb-10 max-w-6xl mx-auto">
    <h3 className="text-2xl font-extrabold text-gray-800">
      الأقسام الأكثر طلباً
    </h3>
    <button className="text-orange-500 font-bold text-sm bg-orange-50 px-6 py-2 rounded-full">
      عرض الكل
    </button>
  </div>

  {/* التعديل هنا: ضفنا pt-6 عشان ندي مساحة للتكبير والـ Ring من فوق */}
  {/* وضفنا px-4 عشان الـ Ring ما يتخنقش من الجوانب برضه */}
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

      {/* 4. Popular Dishes - هنا بنعرض الأكلات المفلترة بس */}
      <section className="mt-24 px-4 md:px-20 mb-32">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-black text-gray-800 mb-10">أهم الأكلات النهاردة 🔥</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredDishes.map((dish, index) => (
              <ProductCard 
                key={dish.id} 
                dish={dish} 
                index={index} 
                addToCart={addToCart} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Footer */}
      <Footer />

      {/* 6. Side Cart */}
      <Cart 
        isCartOpen={isCartOpen} 
        setIsCartOpen={setIsCartOpen} 
        cartItems={cartItems} 
        updateQty={updateQty} 
        removeItem={removeItem} 
      />
    </div>
  );
}

export default App;