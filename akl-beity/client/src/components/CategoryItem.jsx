/* eslint-disable react/prop-types */
import { motion } from "framer-motion";

const CategoryItem = ({ cat, index, setSelectedCategory, activeCategory }) => {
  // بنعرف هل القسم ده هو المختار حالياً ولا لأ
  const isActive = activeCategory === cat.slug;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.5 }} 
      animate={{ opacity: 1, scale: 1 }} 
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }} 
      whileTap={{ scale: 0.95 }}
      onClick={() => setSelectedCategory(cat.slug)} // تغيير القسم عند الضغط
      className="flex flex-col items-center gap-4 min-w-[100px] cursor-pointer group"
    >
      <div className={`
  ${cat.color} w-20 h-20 rounded-3xl flex items-center justify-center text-3xl shadow-sm 
  transition-all duration-300 transform
  ${isActive 
    ? 'ring-[3px] ring-orange-500 ring-offset-4 shadow-lg scale-105' 
    : 'group-hover:shadow-md group-hover:-translate-y-1'}
`}>
  {cat.icon}
</div>
      
      <span className={`
        font-bold transition-colors
        ${isActive ? 'text-orange-600' : 'text-gray-700 group-hover:text-orange-600'}
      `}>
        {cat.name}
      </span>
    </motion.div>
  );
};

export default CategoryItem;