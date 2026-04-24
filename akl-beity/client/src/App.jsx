/* eslint-disable no-unused-vars */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast, { Toaster } from 'react-hot-toast';
import { Routes, Route } from 'react-router-dom';

// --- الاستيراد من الملفات الخارجية ---
import Home from './pages/Home'; // 1. استدعاء صفحة الهوم الجديدة
import { categories, popularDishes } from "./data/data";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import CategoryItem from "./components/CategoryItem";
import Cart from "./components/Cart"; 
import Footer from "./components/Footer";
import Kitchens from "./components/Kitchens"; // تأكد من المسار
import KitchenPage from './pages/KitchenPage';
import ProductDetailsModal from "./components/ProductDetailsModal";
import CartFloatingButton from './components/Cart/CartFloatingButton';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentDishIndex, setCurrentDishIndex] = useState(0);

  const [selectedDish, setSelectedDish] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("akl_beity_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("akl_beity_cart", JSON.stringify(cartItems));
  }, [cartItems]);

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

const addToCart = (dish) => {
    setCartItems((prev) => {
      const isExist = prev.find((item) => item.id === dish.id);
      if (isExist) {
        return prev.map((item) => item.id === dish.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...dish, qty: 1 }];
    });

    toast.custom((t) => (
      <div
        className={`${
          t.visible ? 'animate-in fade-in zoom-in slide-in-from-bottom-5' : 'animate-out fade-out zoom-out slide-out-to-right-20'
        } max-w-md w-full bg-white shadow-2xl rounded-[24px] pointer-events-auto flex overflow-hidden border border-orange-100 duration-300`}
        style={{
          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)', // دي اللي بتخلي الحركة ناعمة جداً
          transform: t.visible ? 'scale(1) translateY(0)' : 'scale(0.8) translateX(100px)',
          opacity: t.visible ? 1 : 0,
        }}
      >
        <div className="flex-1 w-0 p-4">
          <div className="flex items-center">
            <img 
              className="h-12 w-12 rounded-2xl object-cover shadow-sm" 
              src={dish.image} 
              alt={dish.name} 
            />
            <div className="mr-3">
              <p className="text-sm font-black text-gray-900">تم إضافة {dish.name}</p>
              <p className="text-xs text-gray-500 font-bold">الأكلة نورت السلة 😋</p>
            </div>
          </div>
        </div>
        <div className="flex border-r border-gray-50">
          <button
            onClick={() => toast.dismiss(t.id)}
            className="w-full px-8 flex items-center justify-center text-sm font-black text-orange-500 hover:bg-orange-50 transition-colors active:scale-90"
          >
            إغلاق
          </button>
        </div>
      </div>
    ), { duration: 2500 });
  };

  const removeItem = (id) => setCartItems((prev) => prev.filter((item) => item.id !== id));

  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty < 1 ? null : { ...item, qty: newQty };
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const openDishDetails = (dish) => {
    setSelectedDish(dish);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-right overflow-x-hidden" dir="rtl">
      <Toaster position="bottom-center" />

      {/* Navbar ثابت في كل الصفحات */}
      <Navbar 
        cartCount={cartItems.length} 
        setIsCartOpen={setIsCartOpen} 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        filteredDishes={filteredDishes} 
      />

      <main>
        <Routes>
          {/* 🏠 الصفحة الرئيسية - ندينا على الـ Component اللي اسمه Home */}
          <Route path="/" element={
            <Home 
              searchTerm={searchTerm} 
              setSearchTerm={setSearchTerm} 
              filteredDishes={filteredDishes}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              addToCart={addToCart}
              openDishDetails={openDishDetails} 
            />
          } />

          {/* 🍽️ صفحة المطبخ الديناميكية */}
          <Route path="/kitchen/:id" element={<KitchenPage />} />
        </Routes>
      </main>

      <Footer />

      {/* المكونات العائمة (السلة والمودال) */}
      <Cart 
        isCartOpen={isCartOpen} 
        setIsCartOpen={setIsCartOpen} 
        cartItems={cartItems} 
        updateQty={updateQty} 
        removeItem={removeItem} 
      />

      <ProductDetailsModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        dish={selectedDish} 
        addToCart={addToCart} 
      />
      <CartFloatingButton />
    </div>
  );
}

export default App;