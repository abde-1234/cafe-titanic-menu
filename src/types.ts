export interface MenuItem {
  id: string;
  name: string;
  price: number;
  currency?: string;
  description?: string;
  itemsIncluded?: string[];
  image?: string;
  badge?: string;
  highlight?: boolean;
  category: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle?: string;
  iconName: string;
  note?: string;
  layout: 'list' | 'cards' | 'combos' | 'grid';
  items: MenuItem[];
}

export interface CafeInfo {
  name: string;
  since: string;
  slogan: string;
  tagline: string;
  address: string;
  city: string;
  country: string;
  phone: string;
  phoneRaw: string;
  openingHours: string;
  heroImage: string;
}
