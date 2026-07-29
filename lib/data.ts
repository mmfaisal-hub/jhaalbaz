export const menuData = [
  {
    id: 'm1',
    name: 'নাগা ফায়ার উইংস',
    description: 'স্পেশাল নাগা সস এবং লেবুর মিশ্রণে তৈরি মচমচে চিকেন উইংস।',
    price: '৳ ২৯০',
    spiceLevel: 4,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=2340&auto=format&fit=crop',
  },
  {
    id: 'm2',
    name: 'ঝালবাজ সিগনেচার বিফ ভুনা',
    description: 'কালো জিরা, শুকনা মরিচ এবং চুইঝালের তীব্রতায় তৈরি বিফ ভুনা।',
    price: '৳ ৪৫০',
    spiceLevel: 5,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?q=80&w=2215&auto=format&fit=crop',
  },
  {
    id: 'm3',
    name: 'স্পাইসি পেরি পেরি রাইস',
    description: 'ঝাল পেরি পেরি সসে টস করা ভাত, সাথে গ্রিল্ড চিকেন।',
    price: '৳ ৩২০',
    spiceLevel: 3,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=2213&auto=format&fit=crop',
  },
  {
    id: 'm4',
    name: 'আগুন ফ্রাইজ',
    description: 'চিজ, স্পেশাল স্পাইস ডাস্ট এবং সিগনেচার হট সস দেওয়া ফ্রেঞ্চ ফ্রাই।',
    price: '৳ ১৮০',
    spiceLevel: 2,
    image: 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=2340&auto=format&fit=crop',
  },
];

export const spiceLevels = [
  { level: 1, name: 'হালকা ঝাল', description: 'সবার জন্য পারফেক্ট' },
  { level: 2, name: 'ঝাল ঝাল', description: 'একটু মজা, একটু ঘাম' },
  { level: 3, name: 'আগুন', description: 'যাদের ঝাল সহ্য করার অভ্যাস আছে' },
  { level: 4, name: 'ভয়ংকর', description: 'চোখে পানি আসতে বাধ্য' },
  { level: 5, name: 'ঝালবাজ', description: 'শুধু সাহসীদের জন্য' },
];

export const hallOfFlameData: Array<{id: string, name: string, challenge: string, spiceLevel: number, time: string, image: string}> = [
  // Empty initially for production launch
];

export const reviewsData = [
  {
    id: 'r1',
    name: 'শরীফ উদ্দীন',
    review: 'লেভেল ৪ ট্রাই করেছিলাম। সত্যিই চোখে পানি চলে এসেছে! কিন্তু ফ্লেভারটা অসাধারন ছিল। আবার আসবো।',
    rating: 5,
  },
  {
    id: 'r2',
    name: 'তাসনিয়া মিমি',
    review: 'যারা ঝাল খেতে পছন্দ করেন, তাদের জন্য এটা স্বর্গ। সিগনেচার বিফ ভুনার স্বাদ মুখে লেগে থাকার মতো।',
    rating: 5,
  },
  {
    id: 'r3',
    name: 'আদনান হোসেন',
    review: 'চ্যালেঞ্জটা নিয়েছিলাম, হেরে গেছি! তবে মচমচে উইংসগুলো বেস্ট ছিল। সার্ভিস খুব ভালো।',
    rating: 4,
  },
];

export const locationData = {
  address: 'বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা',
  phone: '+৮৮০ ১৬০০-১১২২৩৩',
  hours: 'প্রতিদিন দুপুর ১২টা - রাত ১১টা',
  mapPlaceholder: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2348&auto=format&fit=crop',
};
