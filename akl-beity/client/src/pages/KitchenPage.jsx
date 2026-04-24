/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { kitchens, popularDishes } from '../data/data'; 
import KitchenHero from '../components/Kitchen/KitchenHero';
import KitchenMenu from '../components/Kitchen/KitchenMenu'; 
import { FiStar, FiUser, FiMessageSquare, FiSend } from 'react-icons/fi';
import toast, { Toaster } from 'react-hot-toast';

// استيراد السوايبير والموديولز المطلوبة
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';

// استيراد ستايلات السوايبير
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const KitchenPage = () => {
  const { id } = useParams();
  const kitchen = kitchens.find(k => k.id === parseInt(id));
  const kitchenDishes = popularDishes.filter(dish => dish.kitchenId === parseInt(id));

  // 1. استرجاع البيانات من localStorage
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem(`reviews_kitchen_${id}`);
    return savedReviews ? JSON.parse(savedReviews) : [
      { id: 1, name: "أحمد علي", comment: "بجد المحشي كان وهمي، والنظافة باينة في كل حاجة. تسلم إيديكم!", rating: 5 },
      { id: 2, name: "سارة محمود", comment: "أول مرة أطلب أكل بيتي ويكون طعمه أحسن من المطاعم بكتير.", rating: 5 },
      { id: 3, name: "محمد حسن", comment: "التوصيل كان في الميعاد والأكل وصل سخن جداً. تجربة ممتازة.", rating: 5 },
      { id: 4, name: "ليلى محمود", comment: "نفس بيتي حقيقي والأكل وصلي سخن جداً، شكراً ليكم.", rating: 5 }
    ];
  });

  const [newReview, setNewReview] = useState({ user: '', comment: '', rating: 5 });

  // 2. حفظ البيانات تلقائياً
  useEffect(() => {
    localStorage.setItem(`reviews_kitchen_${id}`, JSON.stringify(reviews));
  }, [reviews, id]);

  const handleSendReview = (e) => {
    e.preventDefault();
    if (!newReview.user || !newReview.comment) {
      toast.error("يرجى ملء كافة الحقول المطلوبة");
      return;
    }
    const reviewToAdd = {
      id: Date.now(),
      name: newReview.user,
      comment: newReview.comment,
      rating: newReview.rating
    };
    setReviews([reviewToAdd, ...reviews]);
    setNewReview({ user: '', comment: '', rating: 5 });
    toast.success("تم إضافة تقييمك بنجاح");
  };

  if (!kitchen) return <div className="pt-40 text-center font-black">المطبخ غير موجود</div>;

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      <Toaster position="bottom-center" />
      
      <KitchenHero kitchen={kitchen} />
      
      <KitchenMenu dishes={kitchenDishes} kitchenName={kitchen.name} />

      {/* سيكشن عن المطبخ */}
      <section className="py-20 bg-gray-50 px-6" dir="rtl">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[40px] p-8 md:p-16 shadow-sm border border-gray-100 relative">
            <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
              <div className="w-full md:w-1/3">
                <img src={kitchen.image} alt={kitchen.name} className="rounded-[30px] w-full h-[400px] object-cover shadow-2xl rotate-2" />
              </div>
              <div className="w-full md:w-2/3 text-right">
                <h2 className="text-3xl font-black text-gray-900 mb-6">مطبخ {kitchen.name}.. الطعم الأصلي ❤️</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  في مطبخنا، نهتم بأدق التفاصيل لنقدم لكم تجربة طعام بيتي حقيقية بنظافة تشرّفكم.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[{ icon: '🧼', text: 'نظافة فائقة' }, { icon: '👩‍🍳', text: 'نفس بيتي' }].map((item, index) => (
                    <div key={index} className="flex items-center gap-3 bg-gray-50 p-4 rounded-2xl border border-gray-100 font-bold text-gray-700">
                      <span>{item.icon}</span> <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* سيكشن التقييمات - السوايبير المظبوط */}
      <section className="py-24 bg-white border-t border-gray-50 rounded-t-[3rem]" dir="rtl">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 px-6">
            <h2 className="text-3xl font-black text-gray-900">آراء عملائنا</h2>
            <div className="h-1.5 w-20 bg-orange-500 mx-auto rounded-full mt-4"></div>
          </div>

          <div className="pb-16 relative px-4">
            <Swiper
              effect={'coverflow'}
              grabCursor={true}
              centeredSlides={true}
              slidesPerView={'auto'} // مهم جداً عشان العرض يظبط تلقائياً
              initialSlide={1}
              speed={600} // سرعة النقلة (عشان ما ينطش)
              loop={reviews.length > 2}
              coverflowEffect={{
                rotate: 0,
                stretch: 80, // المسافة بين الكروت
                depth: 200, // عمق التأثير 3D
                modifier: 1, // قوة التأثير (خليتها 1 عشان يكون ناعم)
                slideShadows: false,
              }}
              autoplay={{
                delay: 3500,
                disableOnInteraction: true,
              }}
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
              modules={[EffectCoverflow, Pagination, Autoplay]}
              className="!pb-14 !pt-5"
            >
              {reviews.map((rev) => (
                <SwiperSlide key={rev.id} className="!w-[320px] md:!w-[480px]">
                  <div className="bg-white p-8 md:p-12 rounded-[3rem] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.04)] h-[300px] flex flex-col justify-between text-center transition-all duration-300">
                    <div className="flex justify-center gap-1 text-orange-400">
                      {[...Array(rev.rating)].map((_, i) => <FiStar key={i} size={18} fill="currentColor" />)}
                    </div>
                    <p className="text-gray-500 font-medium italic leading-relaxed text-base md:text-lg">
                      "{rev.comment}"
                    </p>
                    <div className="flex items-center justify-center gap-3">
                      <div className="h-px w-8 bg-orange-100"></div>
                      <span className="font-black text-gray-900 text-sm md:text-base">{rev.name}</span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* فورم إضافة التقييم */}
          <div className="max-w-3xl mx-auto bg-[#fafafa] p-8 md:p-12 rounded-[3.5rem] border border-gray-100 shadow-sm mx-6">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-black text-gray-900">شاركنا تجربتك</h3>
              <p className="text-gray-400 text-sm font-bold mt-2">رأيك يساعدنا على التطوير المستمر</p>
            </div>
            
            <form onSubmit={handleSendReview} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <FiUser className="absolute top-1/2 -translate-y-1/2 right-5 text-gray-300" />
                  <input 
                    type="text" placeholder="الاسم الكامل" 
                    value={newReview.user} onChange={(e) => setNewReview({...newReview, user: e.target.value})}
                    className="w-full bg-white border border-gray-100 rounded-2xl py-4 pr-12 text-right outline-none focus:ring-2 focus:ring-orange-500 shadow-sm font-bold"
                  />
                </div>
                <div className="flex items-center justify-between px-6 bg-white border border-gray-100 rounded-2xl h-[56px] shadow-sm">
                  <span className="text-xs font-black text-gray-400">التقييم:</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button type="button" key={star} onClick={() => setNewReview({...newReview, rating: star})}>
                        <FiStar size={20} className={newReview.rating >= star ? 'text-orange-500' : 'text-gray-200'} fill={newReview.rating >= star ? "currentColor" : "none"} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative">
                <FiMessageSquare className="absolute top-5 right-5 text-gray-300" />
                <textarea 
                  placeholder="كيف كانت تجربتك معنا؟" rows="3" 
                  value={newReview.comment} onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                  className="w-full bg-white border border-gray-100 rounded-2xl py-5 pr-12 text-right outline-none focus:ring-2 focus:ring-orange-500 shadow-sm font-bold resize-none"
                ></textarea>
              </div>

              <button type="submit" className="w-full bg-orange-500 text-white py-5 rounded-[1.5rem] font-black text-lg shadow-xl shadow-orange-100 hover:bg-orange-600 transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                إرسال التقييم <FiSend size={20} className="rotate-180" />
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="py-12 bg-gray-50 border-t border-gray-100 text-center">
        <p className="text-gray-400 font-medium italic">
          "صُنع بكل حب لضمان أفضل جودة بيتي"
        </p>
      </footer>
    </div>
  );
};

export default KitchenPage;