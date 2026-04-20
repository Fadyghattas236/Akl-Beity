// src/data/data.js
export const categories = [
 { id: 0, name: "الكل", icon: "🍱", color: "bg-gray-100", slug: "all" }, // ضفنا قسم الكل عشان يرجع يعرض كل حاجة
  { id: 1, name: "محاشي", icon: "🍲", color: "bg-green-100", slug: "traditional" },
  { id: 2, name: "مشويات", icon: "🍗", color: "bg-red-100", slug: "grill" },
  { id: 3, name: "مخبوزات", icon: "🥐", color: "bg-yellow-100", slug: "pastries" },
  { id: 4, name: "حلويات", icon: "🍰", color: "bg-pink-100", slug: "sweets" },
  { id: 5, name: "طواجن", icon: "🥘", color: "bg-orange-100", slug: "casserole" },
  { id: 6, name: "بيتزا", icon: "🍕", color: "bg-blue-100", slug: "pizza" },
];

export const popularDishes = [
  {
    id: 1,
    name: "ورق عنب بالكوارع",
    price: 120,
    cook: "أم أحمد",
    rating: 4.9,
    category: "traditional", // محاشي
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=500",
  },
  {
    id: 2,
    name: 'مكرونة بشاميل "سايحة"',
    price: 85,
    cook: "مطبخ سارة",
    rating: 4.8,
    category: "casserole", // طواجن
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=500",
  },
  {
    id: 3,
    name: "كيلو مشكل مشويات",
    price: 350,
    cook: "الشيف حنان",
    rating: 4.7,
    category: "grill", // مشويات
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=500",
  },
  {
    id: 4,
    name: "طاجن بامية باللحمة",
    price: 150,
    cook: "ست الحبايب",
    rating: 5.0,
    category: "casserole", // طواجن
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb0258143?q=80&w=500",
  },
  {
    id: 5,
    name: "بيتزا سجق شرقي",
    price: 110,
    cook: "مطبخ سارة",
    rating: 4.6,
    category: "pizza", // بيتزا
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500",
  },
  {
    id: 6,
    name: "كرواسون زبدة بيتي",
    price: 45,
    cook: "نونا بيكري",
    rating: 4.9,
    category: "pastries", // مخبوزات
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=500",
  },
  {
    id: 7,
    name: "أرز بلبن بالمكسرات",
    price: 35,
    cook: "أم أحمد",
    rating: 4.8,
    category: "sweets", // حلويات
    image: "https://images.unsplash.com/photo-1590080876351-941da357fde6?q=80&w=500",
  },
  {
    id: 8,
    name: "فراخ مشوية ع الفحم",
    price: 220,
    cook: "الشيف حنان",
    rating: 4.9,
    category: "grill", // مشويات
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=500",
  },
  {
    id: 9,
    name: "محشي كرنب بلدي",
    price: 60,
    cook: "ست الحبايب",
    rating: 5.0,
    category: "traditional", // محاشي
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=500",
  },
];