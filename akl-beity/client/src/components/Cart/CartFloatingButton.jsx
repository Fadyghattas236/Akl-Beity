/* eslint-disable no-unused-vars */
import { useState } from 'react'; // ضفنا useState هنا للمودال
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiX, FiTrash2, FiPlus, FiMinus, FiSend } from 'react-icons/fi';
import { useCart } from '../../context/CartContext'; 

const CartFloatingButton = () => {
  const { 
    cartItems, removeFromCart, decreaseQuantity, addToCart, 
    totalPrice, isCartOpen, setIsCartOpen 
  } = useCart();

  // state للمودال ولبيانات العميل
  const [showCheckout, setShowCheckout] = useState(false);
  const [userData, setUserData] = useState({ name: '', phone: '', address: '' });

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // --- دالة إرسال الطلب للواتساب ---
  const sendToWhatsApp = () => {
    const phoneNumber = "201289438440"; // رقمك الحقيقي
    
    // بناء نص الرسالة بتنسيق أجمل
    let message = `*📦 طـــلـب جـديـد (أكـل بـيـتـي)*%0A`;
    message += `––––––––––––––––––%0A%0A`;
    
    message += `*👤 بـيـانـات العـمـيـل:*%0A`;
    message += `• *الاسم:* ${userData.name}%0A`;
    message += `• *التليفون:* ${userData.phone}%0A`;
    message += `• *العنوان:* ${userData.address}%0A%0A`;
    
    message += `*🛒 الـطـلـبـات:*%0A`;
    
    cartItems.forEach((item, index) => {
      // إضافة رقم الصنف وإيموجي للأكل
      message += `${index + 1}️⃣ *${item.name}*%0A`;
      message += `    العدد: ${item.quantity} × ${item.price} ج.م%0A`;
    });
    
    message += `%0A––––––––––––––––––%0A`;
    message += `*💰 إجمالي الحساب:* ${totalPrice} ج.م%0A`;
    message += `––––––––––––––––––%0A%0A`;
    
    message += `📱 *تم الطلب من تطبيق أكل بيتي*`;

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappURL, '_blank');
  };

  return (
    <>
      {/* 1. الزرار العايم */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.button
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-8 left-8 z-[100] bg-slate-900 text-white p-5 rounded-full shadow-2xl flex items-center gap-3 border-4 border-white"
          >
            <div className="relative">
              <FiShoppingCart className="text-2xl" />
              <span className="absolute -top-4 -right-4 bg-orange-500 text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-white animate-bounce">
                {totalItems}
              </span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. الـ SideCart والـ Modal */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* الخلفية المظلمة */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => { setIsCartOpen(false); setShowCheckout(false); }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
            />

            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              className="fixed top-0 left-0 h-full w-full max-w-md bg-white z-[120] shadow-2xl flex flex-col"
              dir="rtl"
            >
              <div className="p-6 border-b flex justify-between items-center bg-gray-50">
                <h2 className="text-xl font-black text-gray-900">سلة طلباتك</h2>
                <button onClick={() => setIsCartOpen(false)}><FiX size={24}/></button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.map((item) => (
                   <div key={item.id} className="flex gap-4 items-center bg-white p-3 rounded-2xl border border-gray-100">
                     <img src={item.image} className="w-16 h-16 rounded-xl object-cover" />
                     <div className="flex-1 text-right">
                       <h4 className="font-bold text-gray-900 text-sm">{item.name}</h4>
                       <p className="text-orange-500 font-black text-sm">{item.price} ج.م</p>
                       <div className="flex items-center gap-2 mt-2">
                         <button onClick={() => addToCart(item)} className="p-1 bg-gray-100 rounded-md"><FiPlus size={12}/></button>
                         <span className="font-bold">{item.quantity}</span>
                         <button onClick={() => decreaseQuantity(item.id)} className="p-1 bg-gray-100 rounded-md"><FiMinus size={12}/></button>
                       </div>
                     </div>
                     <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-500"><FiTrash2 /></button>
                   </div>
                ))}
              </div>

              {/* Footer مع تبديل بين السلة وفورم البيانات */}
              <div className="p-6 border-t bg-gray-50">
                {!showCheckout ? (
                  <>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-gray-500 font-bold">الإجمالي:</span>
                      <span className="text-2xl font-black text-gray-900">{totalPrice} ج.م</span>
                    </div>
                    <button 
                      onClick={() => setShowCheckout(true)}
                      className="w-full bg-orange-500 text-white py-5 rounded-2xl font-black text-lg shadow-lg"
                    >
                      تأكيد الطلب
                    </button>
                  </>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
                    <h3 className="font-bold text-gray-800">بيانات التوصيل:</h3>
                    <input 
                      type="text" placeholder="الاسم بالكامل" 
                      className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-orange-500 text-sm"
                      onChange={(e) => setUserData({...userData, name: e.target.value})}
                    />
                    <input 
                      type="tel" placeholder="رقم التليفون" 
                      className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-orange-500 text-sm text-right"
                      onChange={(e) => setUserData({...userData, phone: e.target.value})}
                    />
                    <textarea 
                      placeholder="العنوان بالتفصيل" 
                      className="w-full p-4 rounded-xl border border-gray-200 outline-none focus:border-orange-500 text-sm"
                      rows="2"
                      onChange={(e) => setUserData({...userData, address: e.target.value})}
                    ></textarea>
                    <button 
                      onClick={sendToWhatsApp}
                      disabled={!userData.name || !userData.phone}
                      className="w-full bg-green-600 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 disabled:bg-gray-300"
                    >
                      إرسال للواتساب <FiSend />
                    </button>
                    <button onClick={() => setShowCheckout(false)} className="w-full text-gray-400 text-sm font-bold mt-2">رجوع للسلة</button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default CartFloatingButton;