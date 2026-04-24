/* eslint-disable no-unused-vars */

export const categories = [
  { id: 0, name: "الكل", icon: "🍱", color: "bg-gray-100", slug: "all" },
  { id: 1, name: "محاشي", icon: "🍲", color: "bg-green-100", slug: "traditional" },
  { id: 2, name: "مشويات", icon: "🍗", color: "bg-red-100", slug: "grill" },
  { id: 3, name: "مخبوزات", icon: "🥐", color: "bg-yellow-100", slug: "pastries" },
  { id: 4, name: "حلويات", icon: "🍰", color: "bg-pink-100", slug: "sweets" },
  { id: 5, name: "طواجن", icon: "🥘", color: "bg-orange-100", slug: "casserole" },
  { id: 6, name: "بيتزا", icon: "🍕", color: "bg-blue-100", slug: "pizza" },
];

export const kitchens = [
  {
    id: 1,
    name: "أم أحمد",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=500",
    rating: 4.9,
    specialty: "الأكل الفلاحي والمحاشي",
    description: "أكل بيتي على أصوله بسمنة بلدي ونفس طويل.",
    gallery: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=500' },
        { type: 'image', url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=500' }
    ]
  },
  {
    id: 2,
    name: "مطبخ سارة",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=300",
    rating: 4.7,
    specialty: "المكرونات والبيتزا",
    description: "أحلى صواني بشاميل وبيتزا شرقي في المنطقة.",
    gallery: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800' },
        { type: 'image', url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=800' }
    ]
  },
  {
    id: 3,
    name: "الشيف حنان",
    image: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?q=80&w=300",
    rating: 4.8,
    specialty: "المشويات والتتبيلات السورية",
    description: "مشويات على الفحم بتتبيلة سرية وشغل فنادق.",
    gallery: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800' },
        { type: 'video', url: 'https://assets.mixkit.co/videos/preview/mixkit-shish-kebab-on-a-charcoal-grill-40547-large.mp4' }
    ]
  },
  {
    id: 4,
    name: "ست الحبايب",
    image: "https://images.unsplash.com/photo-1484981138541-3d074aa97716?q=80&w=300",
    rating: 5.0,
    specialty: "الطواجن المصرية الأصيلة",
    description: "طواجن زمان اللي بتدفي القلب ومعمولة بحب.",
    gallery: [
        { type: 'image', url: 'https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=800' },
        { type: 'image', url: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800' }
    ]
  },
  {
    id: 5,
    name: "نونا بيكري",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=300",
    rating: 4.9,
    specialty: "المخبوزات والكرواسون",
    description: "مخبوزات طازة يومياً بزبدة طبيعي 100%."
  }
];

export const popularDishes = [
  // مطبخ أم أحمد (kitchenId: 1)
  {
    id: 1,
    kitchenId: 1,
    name: "ورق عنب بالكوارع",
    price: 180,
    cook: "أم أحمد",
    rating: 4.9,
    category: "traditional",
    image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=500",
    description: "طاجن ورق عنب بالكوارع المخلية ومستوي في الفرن.",
    chefSecret: "الكوارع متنظفة ومنقوعة في ليمون وخل ٤ ساعات.",
    spicyLevel: 1,
    time: "180",
  },
  {
    id: 7,
    kitchenId: 1,
    name: "أرز بلبن بالقشطة",
    price: 45,
    cook: "أم أحمد",
    rating: 4.8,
    category: "sweets",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=500",
    description: "أرز بلبن بلدي عليه وش قشطة مكرنش ومكسرات.",
    chefSecret: "اللبن جاي من المزرعة مباشرة.",
    spicyLevel: 1,
    time: "40",
  },
  {
    id: 10,
    kitchenId: 1,
    name: "ممبار بلدي",
    price: 120,
    cook: "أم أحمد",
    rating: 4.7,
    category: "traditional",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500",
    description: "ممبار محشي خلطة سرية ومقلي لحد القرمشة.",
    time: "90",
  },

  // مطبخ سارة (kitchenId: 2)
  {
    id: 2,
    kitchenId: 2,
    name: 'مكرونة بشاميل "سايحة"',
    price: 95,
    cook: "مطبخ سارة",
    rating: 4.8,
    category: "casserole",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=500",
    description: "بشاميل غني بـ 3 أنواع جبنة ومستوية ببطء.",
    chefSecret: "سر الليونة في البشاميل هو خلطة 3 أنواع جبنة.",
    spicyLevel: 1,
    time: "60",
  },
  {
    id: 5,
    kitchenId: 2,
    name: "بيتزا سجق شرقي",
    price: 130,
    cook: "مطبخ سارة",
    rating: 4.6,
    category: "pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=500",
    description: "بيتزا ايطالي بعجينة متخمرة وسجق بيتي.",
    chefSecret: "العجينة متخمرة 24 ساعة.",
    spicyLevel: 2,
    time: "30",
  },

  // الشيف حنان (kitchenId: 3)
  {
    id: 3,
    kitchenId: 3,
    name: "كيلو مشكل مشويات",
    price: 450,
    cook: "الشيف حنان",
    rating: 4.7,
    category: "grill",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=500",
    description: "كفتة وشيش طاووق وريش ضاني على الفحم.",
    chefSecret: "التتبيلة فيها مية بصل وزبادي و7 بهارات سورية.",
    spicyLevel: 2,
    time: "45",
  },
  {
    id: 8,
    kitchenId: 3,
    name: "فراخ مشوية ع الفحم",
    price: 240,
    cook: "الشيف حنان",
    rating: 4.9,
    category: "grill",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?q=80&w=500",
    description: "فرخة كاملة متبلة ومشوية ع الهادي.",
    chefSecret: "الفراخ بتتبل في خلنجان قبل الشوي بيوم.",
    spicyLevel: 2,
    time: "60",
  },

  // ست الحبايب (kitchenId: 4)
  {
    id: 4,
    kitchenId: 4,
    name: "طاجن بامية باللحمة الضاني",
    price: 210,
    cook: "ست الحبايب",
    rating: 5.0,
    category: "casserole",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=500",
    description: "طاجن بامية فريش بلحمة ضاني بلدي.",
    chefSecret: "اللحمة ضاني بتستوي مع 'اللية'.",
    spicyLevel: 3,
    time: "90",
  },
  {
    id: 9,
    kitchenId: 4,
    name: "محشي كرنب بلدي",
    price: 80,
    cook: "ست الحبايب",
    rating: 5.0,
    category: "traditional",
    image: "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=500",
    description: "كرنب فلاحي مسقي بشوربة بط دسمة.",
    chefSecret: "بنسقيها بشوربة بط دسمة جداً.",
    spicyLevel: 2,
    time: "150",
  },

  // نونا بيكري (kitchenId: 5)
  {
    id: 6,
    kitchenId: 5,
    name: "كرواسون زبدة بيتي",
    price: 55,
    cook: "نونا بيكري",
    rating: 4.9,
    category: "pastries",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=500",
    description: "كرواسون فرنساوي بالزبدة الطبيعي مورق وخفيف.",
    chefSecret: "بنستخدم زبدة نيوزلندي طبيعي 100%.",
    spicyLevel: 1,
    time: "120",
  },
  {
    id: 11,
    kitchenId: 5,
    name: "باتيه بالجبنة الرومي",
    price: 35,
    cook: "نونا بيكري",
    rating: 4.8,
    category: "pastries",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=500",
    description: "باتيه مخبوز يومياً بجبنة رومي قديمة.",
    time: "30",
  }
];