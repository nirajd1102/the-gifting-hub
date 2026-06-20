export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  offerPrice: number;
  rating: number;
  stock: "in-stock" | "low-stock" | "out-of-stock";
  trending: boolean;
  images: string[];
  description: string;
  features: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  gradient: string;
  subcategories?: string[];
}

export interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  cta: string;
  gradient: string;
}

export interface Review {
  id: number;
  name: string;
  photo: string;
  rating: number;
  review: string;
  verified: boolean;
}

export interface WhyChooseUs {
  id: string;
  title: string;
  description: string;
  highlight: string;
  icon: string;
}

export interface InstagramReel {
  id: number;
  title: string;
  video: string;
  reelUrl?: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  address: string;
  googleMapsUrl: string;
  phone: string;
  whatsapp: string;
  instagram: string;
  email: string;
  businessHours: string;
  designedBy: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutForm {
  name: string;
  phone: string;
  address: string;
  notes?: string;
}

export type SortOption = "default" | "price-low" | "price-high" | "rating" | "discount";
