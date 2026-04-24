/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { motion } from "framer-motion";
import CountUp from "react-countup";
import Typewriter from "typewriter-effect";
import { FiShoppingCart, FiStar } from "react-icons/fi";
import { HiOutlineBadgeCheck } from "react-icons/hi";

const KitchenHero = ({ kitchen }) => {
  // داتا المعرض (صور وفيديوهات تجريبية احترافية)
  const gallery =
    kitchen.gallery && kitchen.gallery.length > 0
      ? kitchen.gallery
      : [
          {
            type: "image",
            url: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=500",
          },
          {
            type: "image",
            url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=500",
          },
          {
            type: "image",
            url: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=500",
          },
        ];

  // تقسيم الاسم عشان أنميشن الحروف
  const titleWords = kitchen.name ? kitchen.name.split(" ") : ["مطبخ", "البيت"];

  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-white pt-24 pb-12 lg:pt-32 lg:pb-20 px-4 md:px-10 overflow-hidden"
      dir="rtl"
    >
      {/* خلفية Ambient ديكورية */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-orange-100 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[30%] bg-red-50 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        {/* --- 1. الجزء النصي (اليمين) --- */}
        <div className="lg:col-span-5 order-2 lg:order-1 text-right">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="inline-flex items-center gap-3 px-5 py-2 bg-gradient-to-l from-orange-500 to-orange-400 text-white rounded-2xl text-sm font-bold mb-8 shadow-lg shadow-orange-200"
          >
            <span className="flex h-2 w-2 shadow-[0_0_10px_#fff]">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            يُطبخ الآن بكل حب
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-tight mb-8">
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="inline-block ml-3 hover:text-orange-500 transition-colors cursor-default"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="relative border-r-4 border-orange-500 pr-6 mb-10"
          >
            <div className="text-gray-500 text-xl md:text-2xl font-medium leading-relaxed max-w-md">
              <Typewriter
                options={{
                  strings: [
                    kitchen.description ||
                      "أكل بيتي ملوش زي، معمول بسمنة بلدي ونضافة تشرفك.",
                    "نضافة وجودة مضمونة 100%",
                    "طعم حقيقي من قلب البيت",
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 30,
                  deleteSpeed: 10,
                  pauseFor: 2000,
                }}
              />
            </div>
          </motion.div>

          <div className="flex gap-8 mb-12 flex-row-reverse justify-start">
            <div className="text-center">
              <p className="text-3xl font-black text-gray-900">
                <CountUp end={150} duration={3} />+
              </p>
              <p className="text-xs text-gray-400 font-bold uppercase mt-1">
                طلب ناجح
              </p>
            </div>
            <div className="w-[1px] h-10 bg-gray-100 self-center" />
            <div className="text-center">
              <p className="text-3xl font-black text-gray-900">
                <CountUp end={4.9} decimals={1} duration={3} />
              </p>
              <p className="text-xs text-gray-400 font-bold uppercase mt-1">
                تقييم العملاء
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap gap-5 flex-row-reverse"
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                shadow: "0 20px 40px rgba(249,115,22,0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-orange-500 text-white px-12 py-5 rounded-[2rem] font-black text-xl flex items-center gap-3 group"
            >
              اطلب دلوقتي
              <span className="group-hover:translate-x-[-5px] transition-transform font-normal text-2xl">
                <FiShoppingCart />
              </span>
            </motion.button>

            <button className="px-8 py-5 rounded-[2rem] font-bold text-gray-600 border-2 border-gray-100 hover:bg-gray-50 transition-all">
              قصة المطبخ
            </button>
          </motion.div>
        </div>

        {/* --- 2. الجزء البصري (الشمال) - Bento Grid Gallery --- */}
        <div className="lg:col-span-7 order-1 lg:order-2 relative h-[500px] md:h-[650px] w-full group">
          <div className="grid grid-cols-12 grid-rows-12 gap-4 h-full w-full">
            
            {/* الصورة الكبيرة الرئيسية */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="col-span-8 row-span-12 relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white shadow-orange-100/50"
            >
              <img 
                src={gallery[0]?.url} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" 
                alt="Main dish" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-6 right-6 bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/30 text-white text-xs font-bold">
                الأكثر طلباً 🔥
              </div>
            </motion.div>

            {/* الصورة الجانبية العلوية */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="col-span-4 row-span-5 relative rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white shadow-gray-100"
            >
              <img 
                src={gallery[1]?.url || gallery[0]?.url} 
                className="w-full h-full object-cover" 
                alt="Side dish 1" 
              />
            </motion.div>

            {/* الجزء الخاص بالفيديو أو الصورة الثالثة */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="col-span-4 row-span-7 relative rounded-[2.5rem] overflow-hidden shadow-xl border-4 border-white bg-orange-50 group/item"
            >
              {gallery[2]?.type === 'video' ? (
                <video 
                  src={gallery[2].url} 
                  autoPlay muted loop playsInline 
                  className="w-full h-full object-cover"
                />
              ) : (
                <img 
                  src={gallery[2]?.url || gallery[0]?.url} 
                  className="w-full h-full object-cover grayscale-[0.3] group-hover/item:grayscale-0 transition-all" 
                  alt="Side dish 2" 
                />
              )}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-orange-500 shadow-lg scale-0 group-hover/item:scale-100 transition-transform">
                  ▶
                </div>
              </div>
            </motion.div>
          </div>

          {/* الكارت العائم */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -bottom-8 left-10 z-30 bg-white/90 backdrop-blur-xl p-5 rounded-[2rem] shadow-2xl shadow-orange-200/50 flex items-center gap-4 border border-orange-50"
          >
            <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-2xl">
              🍯
            </div>
            <div className="text-right">
              <p className="text-gray-900 font-black text-sm">
                مكونات طبيعية 100%
              </p>
              <p className="text-gray-400 text-[10px] font-bold uppercase leading-none">
                ضمان الجودة البيتي
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default KitchenHero;