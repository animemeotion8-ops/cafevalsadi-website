export interface MenuItem {
  name: string;
  price: string;
  description?: string;
  category: string;
  isSpicy?: boolean;
  isVeg?: boolean; // Assuming all veg based on prompt, but good to have
}

export interface Review {
  name: string;
  rating: number;
  text: string;
  role?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TurfFeature {
  icon: any;
  title: string;
  desc: string;
}