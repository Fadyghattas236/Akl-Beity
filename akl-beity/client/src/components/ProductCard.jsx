/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

// المكون ده بياخد 3 حاجات: بيانات الأكلة (dish)، ترتيبها (index)، ووظيفة الإضافة للسلة (addToCart)
const ProductCard = ({ dish, index, addToCart }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -12, scale: 1.02 }}
      className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100"
    >
      {/* الجزء العلوي: الصورة والتقييم */}
      <div className="relative h-52 overflow-hidden">
        <motion.img 
          whileHover={{ scale: 1.15 }} 
          transition={{ duration: 0.6 }} 
          src={dish.image} 
          className="w-full h-full object-cover" 
          alt={dish.name} 
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm z-10">
          {dish.rating} ⭐
        </div>
      </div>
      
      {/* الجزء السفلي: البيانات والسعر */}
      <div className="p-6">
        <h4 className="text-lg font-bold text-gray-800 mb-1">{dish.name}</h4>
        <p className="text-gray-400 text-xs mb-6">من يد: {dish.cook}</p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-black text-orange-600">{dish.price} ج.م</span>
          <motion.button 
            whileTap={{ scale: 0.9 }} 
            onClick={() => addToCart(dish)}
            className="bg-orange-50 text-orange-500 p-3 rounded-xl hover:bg-orange-500 hover:text-white transition-colors"
          >
            <ShoppingCart size={18} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;