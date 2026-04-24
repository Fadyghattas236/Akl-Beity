/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Autoplay } from 'swiper/modules';
import { Link } from 'react-router-dom'; // ضفنا اللينك هنا

// استيراد ستايلات Swiper
import 'swiper/css';
import 'swiper/css/effect-cards';

const kitchens = [
  { id: 1, name: "مطبخ أم أحمد", specialty: "محاشي وممبار مصري", rating: 4.9, image: "chef-1.png" },
  { id: 2, name: "ست الكل", specialty: "بشاميل ورقاق باللحمة", rating: 4.8, image: "chef-1.png"  },
  { id: 3, name: "لقمة هنية", specialty: "حلويات شرقية وبيتي", rating: 5.0, image: "chef-1.png"  },
  { id: 4, name: "مطبخ الهنا", specialty: "طواجن فرن وصواني", rating: 4.7, image: "chef-1.png"  },
  { id: 5, name: "بيت العيلة", specialty: "كشري وإسكندراني", rating: 4.6, image: "chef-1.png"  },
  { id: 6, name: "أكلة زمان", specialty: "فتة وموزة ضاني", rating: 4.9, image: "chef-1.png" },
  { id: 7, name: "صحة وعافية", specialty: "مشويات بيتي وتتبيلة", rating: 4.8, image: "chef-1.png"  },
  { id: 8, name: "نَفَس بيتي", specialty: "مخبوزات وفطير مشلتت", rating: 5.0, image: "chef-1.png" },
  { id: 9, name: "مطبخ الشيف", specialty: "أسماك وسي فود", rating: 4.7, image: "chef-1.png"  },
  { id: 10, name: "حلويات أم علي", specialty: "تورتات وكاب كيك", rating: 4.9, image: "chef-1.png"  },
];

const getImageUrl = (imagePath) => {
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  return new URL(`../assets/${imagePath}`, import.meta.url).href;
};

const Kitchens = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* المحتوى النصي */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-right"
        >
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
            مين اللي <span className="text-orange-500 underline decoration-orange-200 underline-offset-8">بيطبخلك؟</span> 👩‍🍳
          </h3>
          <p className="text-gray-600 text-xl mb-10 leading-relaxed font-medium">
            مش مجرد أكل، دي بيوت مفتوحة وحب بيتحط في كل طبق. اختار المطبخ اللي ترتاحله وشوف تقييمات الجيران الحقيقية.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-orange-50 p-6 rounded-[2rem] border border-orange-100 transition-transform hover:scale-105">
              <span className="block text-3xl font-black text-orange-600">+50</span>
              <span className="text-sm font-bold text-gray-500">مطبخ معتمد</span>
            </div>
            <div className="bg-green-50 p-6 rounded-[2rem] border border-green-100 transition-transform hover:scale-105">
              <span className="block text-3xl font-black text-green-600">4.9</span>
              <span className="text-sm font-bold text-gray-500">متوسط التقييم</span>
            </div>
          </div>
        </motion.div>

        {/* كروت الـ 3D Swiper */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full max-w-[320px] md:max-w-[400px] mx-auto"
        >
          <Swiper
            effect={'cards'}
            grabCursor={true}
            modules={[EffectCards, Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            className="mySwiper overflow-visible"
          >
            {kitchens.map((kitchen) => (
              <SwiperSlide key={kitchen.id} className="rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border-4 border-white">
                <div className="relative h-[480px] w-full group">
                  <img 
                    src={getImageUrl(kitchen.image)} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    alt={kitchen.name}
                    onError={(e) => { e.target.src = "https://via.placeholder.com/400x500?text=Food+Image"; }}
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
                  
                  <div className="absolute bottom-0 right-0 p-8 text-right w-full">
                    <div className="flex items-center gap-2 bg-orange-500 text-white text-xs font-black px-3 py-1.5 rounded-full w-fit mb-4">
                      <span>⭐</span>
                      <span>{kitchen.rating} (100+ تقييم)</span>
                    </div>
                    <h4 className="text-3xl font-black text-white mb-2">{kitchen.name}</h4>
                    <p className="text-gray-300 text-sm font-bold mb-6">متخصص في: {kitchen.specialty}</p>
                    
                    {/* التعديل هنا: حولنا الـ button لـ Link */}
                    <Link 
                      to={`/kitchen/${kitchen.id}`} 
                      className="inline-block w-full bg-white text-orange-600 py-4 rounded-2xl font-black text-sm text-center hover:bg-orange-500 hover:text-white transition-all transform active:scale-95 shadow-lg"
                    >
                      زيارة المطبخ والمنيو
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

      </div>
    </section>
  );
};

export default Kitchens;