/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useState, useEffect } from 'react'; 
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiClock, FiCheck, FiX } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import toast, { Toaster } from 'react-hot-toast'; 

const KitchenMenu = ({ dishes, kitchenName }) => {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [isLoading, setIsLoading] = useState(true); 
  const [addedId, setAddedId] = useState(null); 
  const { addToCart } = useCart();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleAddToCart = (dish) => {
    addToCart(dish);
    setAddedId(dish.id);
    
    toast.custom((t) => (
      <motion.div
        initial={{ opacity: 0, y: 100, scale: 0.8 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -150, scale: 0.5, transition: { duration: 0.4 } }}
        className="max-w-md w-full bg-white shadow-2xl rounded-[2rem] pointer-events-auto flex border border-gray-100 relative overflow-hidden"
        dir="rtl"
      >
        <div className="flex-1 p-6 flex items-center">
          <img className="h-14 w-14 rounded-xl object-cover shadow-sm" src={dish.image} alt={dish.name} />
          <div className="mr-4 flex-1 text-right">
            <p className="text-sm font-bold text-gray-900 mb-1">مطبخ {kitchenName}</p>
            <p className="text-xs text-gray-500">تم إضافة "{dish.name}" بنجاح</p>
          </div>
        </div>
        <button onClick={() => toast.dismiss(t.id)} className="absolute top-4 left-4 p-2 text-gray-400 hover:text-gray-600">
          <FiX />
        </button>
      </motion.div>
    ), { duration: 3000, position: 'bottom-center' });

    setTimeout(() => setAddedId(null), 1000);
  };

  const categories = ['الكل', ...new Set(dishes.map(dish => dish.category))];
  const filteredDishes = activeCategory === 'الكل' ? dishes : dishes.filter(dish => dish.category === activeCategory);

  return (
    <section className="bg-[#fafafa]" dir="rtl">
      <Toaster position="bottom-center" />

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* رأس القسم */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6 text-right">
          <div>
            <h2 className="text-4xl font-black text-gray-900 mb-2">منيو {kitchenName}</h2>
            <p className="text-gray-500 font-medium text-lg">أصناف مختارة بعناية من مطبخنا إليكم</p>
          </div>
          
          {/* الفلاتر */}
          <div className="flex flex-wrap gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-gray-100">
            {categories.map((cat) => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-xl font-bold text-sm transition-all ${
                  activeCategory === cat ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'text-gray-400 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* شبكة المنتجات */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode='popLayout'>
            {!isLoading && filteredDishes.map((dish) => (
              <motion.div 
                key={dish.id} 
                layout 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }}
                className="group bg-white rounded-[2.5rem] p-4 shadow-sm border border-gray-100 relative transition-all hover:shadow-xl"
              >
                <div className="relative h-64 rounded-[2rem] overflow-hidden mb-6">
                  <img 
                    src={dish.image} 
                    alt={dish.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                </div>
                
                <div className="px-2 text-right">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-orange-600 font-bold text-xl">{dish.price} ج.م</span>
                    <h3 className="text-xl font-black text-gray-900">{dish.name}</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-6 h-10 overflow-hidden leading-relaxed">
                    {dish.description}
                  </p>
                  
                  <div className="flex justify-between items-center border-t border-gray-50 pt-6">
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-bold">
                      <FiClock />
                      <span>{dish.time} دقيقة</span>
                    </div>
                    
                    <motion.button 
                      onClick={() => handleAddToCart(dish)} 
                      whileTap={{ scale: 0.95 }}
                      className={`${
                        addedId === dish.id ? 'bg-green-500' : 'bg-slate-900'
                      } text-white p-4 rounded-2xl transition-colors shadow-lg shadow-gray-100`}
                    >
                      {addedId === dish.id ? <FiCheck size={20} /> : <FiPlus size={20} />}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default KitchenMenu;