import type { MenuCategory } from "@/types/menu";
import pasticcioImg from "@/assets/pasticcio.jpg";
import pizzaImg from "@/assets/pizza.jpg";
import tacosImg from "@/assets/tacos.jpg";
import sandwichImg from "@/assets/sandwich.jpg";
import pouletImg from "@/assets/poulet.jpg";
import saladeImg from "@/assets/salade-jus.jpg";

export const WHATSAPP_PRIMARY = "212651668066";
export const WHATSAPP_SECONDARY = "212687012067";
export const PHONE_PRIMARY = "+212651668066";

export const buildWhatsAppLink = (itemName: string): string => {
  const message = encodeURIComponent(
    `السلام عليكم سناك Jour & Nuit، أريد تقديم طلب جديد:\nHello Snack Jour & Nuit, I want to place a new order:\n\n- ${itemName}\n\nAddress/العنوان: `
  );
  return `https://wa.me/${WHATSAPP_PRIMARY}?text=${message}`;
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "tacos-gratine",
    title: "Tacos Gratiné",
    titleAr: "طاكوس كراتيني",
    subtitle: "Street food premium",
    image: tacosImg,
    icon: "🌯",
    color: "from-orange-900/50 to-red-900/50",
    items: [
      { name: "Tacos Viande Hachée", nameAr: "طاكوس لحم مفروم", price: 35, badge: "Populaire" },
      { name: "Tacos Saucisse", nameAr: "طاكوس سوسيس", price: 30 },
      { name: "Tacos Dinde", nameAr: "طاكوس ديندون", price: 35 },
      { name: "Tacos Nuggets", nameAr: "طاكوس ناجتس", price: 35 },
      { name: "Tacos Mixte", nameAr: "طاكوس ميكست", price: 40, badge: "Best Seller" },
      { name: "Tacos Sépia", nameAr: "طاكوس سيبيا", price: 35 },
    ],
  },
  {
    id: "tacos",
    title: "Tacos",
    titleAr: "طاكوس",
    subtitle: "Fait à la minute",
    image: tacosImg,
    icon: "🌮",
    color: "from-orange-900/40 to-yellow-900/40",
    items: [
      { name: "Tacos Dinde", nameAr: "طاكوس ديندون", price: 30 },
      { name: "Tacos Saucisse", nameAr: "طاكوس سوسيس", price: 25 },
      { name: "Tacos Viande Hachée", nameAr: "طاكوس لحم مفروم", price: 30 },
      { name: "Tacos Mixte", nameAr: "طاكوس ميكست", price: 35 },
      { name: "Tacos Nuggets", nameAr: "طاكوس ناجتس", price: 30 },
      { name: "Tacos Cordon Bleu", nameAr: "طاكوس كوردون بلو", price: 30 },
      { name: "Tacos Sépia", nameAr: "طاكوس سيبيا", price: 35 },
      { name: "Tacos Maxi", nameAr: "طاكوس ماكسي", price: 50, badge: "XL" },
      { name: "Tacos Samarkand", nameAr: "طاكوس سمرقند", price: 40, badge: "Signature" },
    ],
  },
  {
    id: "sandwich",
    title: "Sandwich",
    titleAr: "سندويش",
    subtitle: "Pain frais du jour",
    image: sandwichImg,
    icon: "🥪",
    color: "from-yellow-900/40 to-amber-900/40",
    items: [
      { name: "Sandwich Dinde", nameAr: "سندويش ديندون", price: 20 },
      { name: "Sandwich Saucisse", nameAr: "سندويش سوسيس", price: 20 },
      { name: "Sandwich Thon", nameAr: "سندويش تونة", price: 18 },
      { name: "Sandwich Viande Hachée", nameAr: "سندويش لحم مفروم", price: 25 },
      { name: "Sandwich Chicken", nameAr: "سندويش تشيكن", price: 25 },
      { name: "Sandwich Nuggets", nameAr: "سندويش ناجتس", price: 25 },
      { name: "Sandwich Mixte", nameAr: "سندويش ميكست", price: 28, badge: "Populaire" },
      { name: "Sandwich Sépia", nameAr: "سندويش سيبيا", price: 25 },
    ],
  },
  {
    id: "poulet",
    title: "Poulet",
    titleAr: "دجاج",
    subtitle: "Rôti au four",
    image: pouletImg,
    icon: "🍗",
    color: "from-amber-900/50 to-orange-900/50",
    items: [
      { name: "¼ Poulet Rôti", nameAr: "ربع دجاج مشوي", price: 35 },
      { name: "½ Poulet Rôti", nameAr: "نصف دجاج مشوي", price: 67 },
      { name: "Poulet Complet", nameAr: "دجاج كامل", price: 120, badge: "Famille" },
    ],
  },
  {
    id: "pasticcio",
    title: "Pasticcio",
    titleAr: "باستيشيو",
    subtitle: "Notre signature",
    image: pasticcioImg,
    icon: "🍝",
    color: "from-red-900/40 to-rose-900/40",
    items: [
      { name: "Pasticcio Viande Hachée", nameAr: "باستيشيو لحم مفروم", price: 30, badge: "Populaire" },
      { name: "Pasticcio Saucisse", nameAr: "باستيشيو سوسيس", price: 30 },
      { name: "Pasticcio Dinde", nameAr: "باستيشيو ديندون", price: 30 },
      { name: "Pasticcio Nuggets", nameAr: "باستيشيو ناجتس", price: 35 },
      { name: "Pasticcio Sépia", nameAr: "باستيشيو سيبيا", price: 35 },
      { name: "Pasticcio Mixte", nameAr: "باستيشيو ميكست", price: 40, badge: "Chef's Choice" },
    ],
  },
  {
    id: "les-plats",
    title: "Les Plats",
    titleAr: "الأطباق",
    subtitle: "Généreux & savoureux",
    image: pouletImg,
    icon: "🥘",
    color: "from-red-900/50 to-orange-900/50",
    items: [
      { name: "Plat Dinde", nameAr: "طبق ديندون", price: 40 },
      { name: "Plat Saucisse", nameAr: "طبق سوسيس", price: 40 },
      { name: "Plat Viande Hachée", nameAr: "طبق لحم مفروم", price: 40 },
      { name: "Plat Chicken", nameAr: "طبق تشيكن", price: 40 },
      { name: "Plat Nuggets", nameAr: "طبق ناجتس", price: 40 },
      { name: "Plat Samarkand", nameAr: "طبق سمرقند", price: 40, badge: "Signature" },
      { name: "Plat Émincé Poulet", nameAr: "طبق دجاج مقطع", price: 40 },
      { name: "Plat Mixte", nameAr: "طبق ميكست", price: 45 },
      { name: "Plat Sépia", nameAr: "طبق سيبيا", price: 45 },
    ],
  },
  {
    id: "panini",
    title: "Panini",
    titleAr: "بانيني",
    subtitle: "Pain croustillant",
    image: sandwichImg,
    icon: "🥖",
    color: "from-yellow-900/40 to-orange-900/40",
    items: [
      { name: "Panini Dinde", nameAr: "بانيني ديندون", price: 22 },
      { name: "Panini Saucisse", nameAr: "بانيني سوسيس", price: 22 },
      { name: "Panini Viande Hachée", nameAr: "بانيني لحم مفروم", price: 25 },
      { name: "Panini Chicken", nameAr: "بانيني تشيكن", price: 25 },
      { name: "Panini Nuggets", nameAr: "بانيني ناجتس", price: 25 },
      { name: "Panini Thon", nameAr: "بانيني تونة", price: 20 },
      { name: "Panini Mixte", nameAr: "بانيني ميكست", price: 30, badge: "Populaire" },
      { name: "Panini Sépia", nameAr: "بانيني سيبيا", price: 30 },
    ],
  },
  {
    id: "chika",
    title: "Chika",
    titleAr: "شيكا",
    subtitle: "Spécialité maison",
    image: tacosImg,
    icon: "🥙",
    color: "from-orange-900/50 to-amber-900/50",
    items: [
      { name: "Chika Dinde", nameAr: "شيكا ديندون", price: 35 },
      { name: "Chika Viande Hachée", nameAr: "شيكا لحم مفروم", price: 35 },
      { name: "Chika Mixte", nameAr: "شيكا ميكست", price: 45, badge: "Best Seller" },
    ],
  },
  {
    id: "pizza",
    title: "Pizza",
    titleAr: "بيتزا",
    subtitle: "Cuisson au four",
    image: pizzaImg,
    icon: "🍕",
    color: "from-red-900/40 to-orange-900/40",
    items: [
      { name: "Pizza Marguerite", nameAr: "بيتزا مارغريت", pizzaPrices: { P: 25, M: 30, G: 40 } },
      { name: "Pizza Végétarien", nameAr: "بيتزا نباتية", pizzaPrices: { P: 25, M: 35, G: 45 } },
      { name: "Pizza Thon", nameAr: "بيتزا تونة", pizzaPrices: { P: 25, M: 35, G: 45 } },
      { name: "Pizza Saucisse", nameAr: "بيتزا سوسيس", pizzaPrices: { P: 25, M: 35, G: 45 } },
      { name: "Pizza Dinde", nameAr: "بيتزا ديندون", pizzaPrices: { P: 30, M: 40, G: 50 } },
      { name: "Pizza Viande Hachée", nameAr: "بيتزا لحم مفروم", pizzaPrices: { P: 30, M: 40, G: 50 } },
      { name: "Pizza Fruit de Mer", nameAr: "بيتزا فواكه البحر", pizzaPrices: { P: 35, M: 45, G: 60 }, badge: "Premium" },
      { name: "Pizza 4 Saisons", nameAr: "بيتزا 4 مواسم", pizzaPrices: { P: 35, M: 45, G: 60 } },
      { name: "Pizza Mixte", nameAr: "بيتزا ميكست", pizzaPrices: { P: 35, M: 45, G: 60 } },
      { name: "Pizza 4 Fromage", nameAr: "بيتزا 4 جبن", pizzaPrices: { P: 35, M: 45, G: 60 } },
      { name: "Pizza Charcuterie", nameAr: "بيتزا شاركوتيري", pizzaPrices: { P: 35, M: 45, G: 60 } },
      { name: "Pizza Royal", nameAr: "بيتزا رويال", pizzaPrices: { P: 35, M: 45, G: 60 }, badge: "Best Seller" },
    ],
  },
  {
    id: "salades",
    title: "Salades",
    titleAr: "سلطات",
    subtitle: "Fraîches du jour",
    image: saladeImg,
    icon: "🥗",
    color: "from-green-900/40 to-teal-900/40",
    items: [
      { name: "Salade Neswaz", nameAr: "سلطة نزواز", price: 20 },
      { name: "Salade Mexican", nameAr: "سلطة مكسيكية", price: 20 },
      { name: "Salade Chef", nameAr: "سلطة الشيف", price: 25, badge: "Recommandé" },
      { name: "Salade Maroccan", nameAr: "سلطة مغربية", price: 15 },
      { name: "Salade Bichor", nameAr: "سلطة بيشور", price: 30, badge: "Populaire" },
    ],
  },
  {
    id: "les-jus",
    title: "Les Jus",
    titleAr: "العصائر",
    subtitle: "100% naturels",
    image: saladeImg,
    icon: "🍹",
    color: "from-teal-900/40 to-cyan-900/40",
    items: [
      { name: "Jus Orange", nameAr: "عصير البرتقال", price: 15 },
      { name: "Jus Banane", nameAr: "عصير الموز", price: 15 },
      { name: "Jus Pomme", nameAr: "عصير التفاح", price: 15 },
      { name: "Jus Mokhito", nameAr: "موهيتو", price: 15 },
      { name: "Jus Panachi", nameAr: "بانوشي", price: 20 },
      { name: "Jus Avocat", nameAr: "عصير الأفوكادو", price: 20, badge: "Favori" },
      { name: "Jus Pêches", nameAr: "عصير الخوخ", price: 18 },
    ],
  },
];
