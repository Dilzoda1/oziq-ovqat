import type { Lang } from "@/lib/i18n";

export type Category = {
  id: string;
  emoji: string;
  name: Record<Lang, string>;
};

export type Product = {
  id: string;
  slug: string;
  emoji: string;
  categoryId: string;
  name: Record<Lang, string>;
  unit: Record<Lang, string>;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  stock: number;
  popularity: number;
};

export const LOW_STOCK_THRESHOLD = 8;
export const DELIVERY_FEE = 15000;
export const FREE_DELIVERY_FROM = 300000;

export const categories: Category[] = [
  { id: "bakery", emoji: "🥖", name: { uz: "Non mahsulotlari", ru: "Хлеб", en: "Bakery" } },
  { id: "dairy", emoji: "🥛", name: { uz: "Sut mahsulotlari", ru: "Молочные", en: "Dairy" } },
  { id: "meat", emoji: "🥩", name: { uz: "Go'sht", ru: "Мясо", en: "Meat" } },
  { id: "vegetables", emoji: "🥦", name: { uz: "Sabzavotlar", ru: "Овощи", en: "Vegetables" } },
  { id: "fruits", emoji: "🍎", name: { uz: "Mevalar", ru: "Фрукты", en: "Fruits" } },
  { id: "drinks", emoji: "🧃", name: { uz: "Ichimliklar", ru: "Напитки", en: "Drinks" } },
  { id: "sweets", emoji: "🍫", name: { uz: "Shirinliklar", ru: "Сладости", en: "Sweets" } },
  { id: "household", emoji: "🧻", name: { uz: "Maishiy", ru: "Хозтовары", en: "Household" } },
];

const p = (
  id: string,
  emoji: string,
  categoryId: string,
  uz: string,
  ru: string,
  en: string,
  unit: string,
  price: number,
  extra: Partial<Product> = {},
): Product => ({
  id,
  slug: id,
  emoji,
  categoryId,
  name: { uz, ru, en },
  unit: { uz: unit, ru: unit, en: unit },
  price,
  rating: 4.5,
  reviews: 24,
  stock: 40,
  popularity: 50,
  ...extra,
});

export const products: Product[] = [
  p("non-oddiy", "🍞", "bakery", "Oddiy non", "Хлеб обычный", "White bread", "1 dona", 4500, {
    oldPrice: 5000,
    rating: 4.8,
    reviews: 210,
    popularity: 98,
    stock: 60,
  }),
  p("patir", "🥯", "bakery", "Patir non", "Патыр", "Patir bread", "1 dona", 8000, {
    rating: 4.9,
    reviews: 132,
    popularity: 88,
  }),
  p("baton", "🥖", "bakery", "Baton", "Батон", "Baguette", "400 g", 6500, { stock: 5, popularity: 60 }),
  p("lavash", "🫓", "bakery", "Lavash", "Лаваш", "Lavash", "2 dona", 7000, { stock: 0, popularity: 44 }),
  p("sut", "🥛", "dairy", "Sut 2.5%", "Молоко 2.5%", "Milk 2.5%", "1 l", 12000, {
    oldPrice: 15000,
    rating: 4.7,
    reviews: 340,
    popularity: 99,
  }),
  p("kefir", "🍶", "dairy", "Kefir", "Кефир", "Kefir", "0.5 l", 9000, { popularity: 70 }),
  p("tvorog", "🧀", "dairy", "Tvorog", "Творог", "Cottage cheese", "250 g", 18000, { stock: 6, popularity: 65 }),
  p("smetana", "🥣", "dairy", "Smetana", "Сметана", "Sour cream", "400 g", 16000, { popularity: 62 }),
  p("tuxum", "🥚", "dairy", "Tuxum", "Яйца", "Eggs", "10 dona", 22000, {
    oldPrice: 25000,
    rating: 4.6,
    reviews: 180,
    popularity: 95,
  }),
  p("mol-goshti", "🥩", "meat", "Mol go'shti", "Говядина", "Beef", "1 kg", 105000, {
    rating: 4.8,
    reviews: 96,
    popularity: 85,
  }),
  p("qoy-goshti", "🍖", "meat", "Qo'y go'shti", "Баранина", "Lamb", "1 kg", 130000, { stock: 4, popularity: 58 }),
  p("tovuq", "🍗", "meat", "Tovuq go'shti", "Курица", "Chicken", "1 kg", 42000, {
    oldPrice: 48000,
    popularity: 90,
  }),
  p("kolbasa", "🌭", "meat", "Kolbasa", "Колбаса", "Sausage", "500 g", 55000, { popularity: 52 }),
  p("kartoshka", "🥔", "vegetables", "Kartoshka", "Картофель", "Potato", "1 kg", 7000, { popularity: 86 }),
  p("piyoz", "🧅", "vegetables", "Piyoz", "Лук", "Onion", "1 kg", 5000, { popularity: 80 }),
  p("sabzi", "🥕", "vegetables", "Sabzi", "Морковь", "Carrot", "1 kg", 6000, { popularity: 76 }),
  p("pomidor", "🍅", "vegetables", "Pomidor", "Помидоры", "Tomato", "1 kg", 14000, {
    oldPrice: 17000,
    popularity: 84,
  }),
  p("bodring", "🥒", "vegetables", "Bodring", "Огурцы", "Cucumber", "1 kg", 12000, { stock: 7, popularity: 72 }),
  p("karam", "🥬", "vegetables", "Karam", "Капуста", "Cabbage", "1 kg", 5500, { popularity: 55 }),
  p("olma", "🍎", "fruits", "Olma", "Яблоко", "Apple", "1 kg", 15000, {
    oldPrice: 18000,
    rating: 4.9,
    reviews: 260,
    popularity: 97,
  }),
  p("qizil-olma", "🍏", "fruits", "Qizil olma", "Красное яблоко", "Red apple", "1 kg", 17000, { popularity: 74 }),
  p("yashil-olma", "🍐", "fruits", "Yashil olma", "Зелёное яблоко", "Green apple", "1 kg", 19000, {
    popularity: 68,
  }),
  p("import-olma", "🍎", "fruits", "Import olma", "Импортное яблоко", "Imported apple", "1 kg", 28000, {
    stock: 3,
    popularity: 40,
  }),
  p("banan", "🍌", "fruits", "Banan", "Банан", "Banana", "1 kg", 24000, { popularity: 82 }),
  p("uzum", "🍇", "fruits", "Uzum", "Виноград", "Grapes", "1 kg", 26000, { popularity: 66 }),
  p("suv", "💧", "drinks", "Ichimlik suvi", "Питьевая вода", "Drinking water", "1.5 l", 4000, { popularity: 92 }),
  p("sok", "🧃", "drinks", "Olma sharbati", "Яблочный сок", "Apple juice", "1 l", 18000, {
    oldPrice: 21000,
    popularity: 71,
  }),
  p("choy", "🍵", "drinks", "Ko'k choy", "Зелёный чай", "Green tea", "100 g", 13000, { popularity: 64 }),
  p("kofe", "☕", "drinks", "Kofe", "Кофе", "Coffee", "200 g", 45000, { stock: 8, popularity: 59 }),
  p("shokolad", "🍫", "sweets", "Shokolad", "Шоколад", "Chocolate", "100 g", 14000, {
    oldPrice: 16000,
    popularity: 78,
  }),
  p("pechenye", "🍪", "sweets", "Pechenye", "Печенье", "Cookies", "300 g", 17000, { popularity: 63 }),
  p("muzqaymoq", "🍦", "sweets", "Muzqaymoq", "Мороженое", "Ice cream", "500 g", 25000, {
    stock: 2,
    popularity: 69,
  }),
  p("pelmeni", "🥟", "sweets", "Muzlatilgan pelmeni", "Пельмени", "Frozen dumplings", "800 g", 48000, {
    popularity: 61,
  }),
  p("salfetka", "🧻", "household", "Salfetka", "Салфетки", "Napkins", "100 dona", 9000, { popularity: 48 }),
  p("yuvish-vositasi", "🧴", "household", "Idish yuvish vositasi", "Средство для посуды", "Dish soap", "500 ml", 21000, {
    popularity: 45,
  }),
  p("paket", "🛍️", "household", "Chiqindi paketi", "Мусорные пакеты", "Trash bags", "30 dona", 12000, {
    stock: 0,
    popularity: 30,
  }),
];

export const promoCodes: Record<string, { percent: number; minTotal: number }> = {
  WELCOME10: { percent: 10, minTotal: 50000 },
  FRESH15: { percent: 15, minTotal: 150000 },
};

export function discountPercent(product: Product) {
  if (!product.oldPrice) return 0;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}
