export interface MenuItem {
  name: string;
  nameAr?: string;
  description?: string;
  price?: number; // in DH
  pizzaPrices?: { P: number; M: number; G: number }; // for pizza
  badge?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  titleAr: string;
  subtitle?: string;
  image: string;
  icon: string;
  items: MenuItem[];
  color: string;
}

export interface CartItem {
  id: string; // unique key: name + size
  name: string;
  size?: "P" | "M" | "G";
  price: number;
  qty: number;
}
