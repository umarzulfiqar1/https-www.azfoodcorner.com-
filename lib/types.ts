export type Category = {
  id: string;
  name: string;
  slug: string;
  sortOrder: number;
  image: string;
};

export type Badge = {
  text: string;
  color: string;
};

export type MenuItem = {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  badge: Badge | null;
  image: string;
  featured: boolean;
  available: boolean;
};

export type Catalog = {
  currency: string;
  locale: string;
  categories: Category[];
  items: MenuItem[];
};

export type CartLine = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

export type OrderType = "delivery" | "pickup";
