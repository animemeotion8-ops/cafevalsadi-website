import { MenuItem, Review, FAQItem } from './types';
import { Utensils, Zap, Users, Car, Music, Sun } from 'lucide-react';

export const MENU_ITEMS: MenuItem[] = [
  // Combos
  { name: "Hot Pot Rice With Red Cream Sauce", price: "₹190", category: "Combos" },
  { name: "Burrito Rice With Salsa Sauce", price: "₹190", category: "Combos" },
  { name: "White Rice With Cheese Sauce", price: "₹220", category: "Combos" },

  // Rice & Pulao
  { name: "Veg Pulao", price: "₹160", category: "Rice & Pulao" },
  { name: "Paneer Pulao", price: "₹180", category: "Rice & Pulao" },
  { name: "Veg Fried Rice", price: "₹160", category: "Rice & Pulao" },
  { name: "Schezwan Rice", price: "₹160", category: "Rice & Pulao", isSpicy: true },
  { name: "Cafe Valsadi Fried Rice", price: "₹180", category: "Rice & Pulao" },
  { name: "Mexican Fried Rice", price: "₹160", category: "Rice & Pulao" },

  // Pizza
  { name: "Margarita", price: "₹120", category: "Pizza" },
  { name: "Classic Veg", price: "₹180", category: "Pizza" },
  { name: "Fresh Farm House", price: "₹220", category: "Pizza" },
  { name: "Tandoori Paneer", price: "₹220", category: "Pizza", isSpicy: true },

  // Pasta
  { name: "Alfredo", price: "₹190", category: "Pasta" },
  { name: "Arrabiata", price: "₹190", category: "Pasta", isSpicy: true },
  { name: "Pink Sauce", price: "₹200", category: "Pasta" },

  // Burgers & Sandwiches
  { name: "Veg Grilled", price: "₹120", category: "Burgers & Sandwiches" },
  { name: "Veg Cheese Grill", price: "₹180", category: "Burgers & Sandwiches" },
  { name: "Mexican Cheese Grill", price: "₹200", category: "Burgers & Sandwiches" },
  { name: "Veg Sandwich", price: "₹60", category: "Burgers & Sandwiches" },
  { name: "Aloo Tikki Burger", price: "₹60", category: "Burgers & Sandwiches" },
  { name: "Veg Burger", price: "₹90", category: "Burgers & Sandwiches" },
  { name: "Crispy Paneer Burger", price: "₹100", category: "Burgers & Sandwiches" },

  // Snacks
  { name: "Salted Fries", price: "₹80", category: "Snacks" },
  { name: "Peri Peri Fries", price: "₹100", category: "Snacks", isSpicy: true },
  { name: "Loaded Fries", price: "₹140", category: "Snacks" },
  { name: "Garlic Bread (Cheese)", price: "₹120", category: "Snacks" },
  { name: "Chili Garlic Poppers", price: "₹110", category: "Snacks" },
  { name: "Spring Rolls", price: "₹120", category: "Snacks" },
  { name: "Nachos (Salsa/Cheese)", price: "₹150", category: "Snacks" },
  { name: "Valsadi Nuggets", price: "₹100", category: "Snacks" },

  // Maggi
  { name: "Masala Maggi", price: "₹50", category: "Maggi" },
  { name: "Cheese Maggi", price: "₹90", category: "Maggi" },
  { name: "Schezwan Maggi", price: "₹90", category: "Maggi", isSpicy: true },

  // Wraps
  { name: "Mexican Wrap", price: "₹100", category: "Wraps" },
  { name: "Tandoori Paneer Wrap", price: "₹130", category: "Wraps" },
  { name: "Cafe Valsadi Special Wrap", price: "₹160", category: "Wraps" },
];

export const REVIEWS: Review[] = [
  { name: "Jiya Shah", rating: 5, text: "Amazing open café with fresh air! The vibe is just unmatched in Valsad." },
  { name: "Manoj Kurmi", rating: 5, text: "Huge café with vibrant ambience. Perfect place to hang out with friends." },
  { name: "Madhusudan Mahale", rating: 5, text: "Cozy place with great snacks. The service is top notch." },
  { name: "Sports Group", rating: 5, text: "Loved the turf + café combo. Perfect weekend hangout after a match.", role: "Regulars" },
  { name: "Family Guest", rating: 5, text: "Kids-friendly & very comfortable. Free parking is a huge plus.", role: "Visitor" },
];

export const FAQS: FAQItem[] = [
  { question: "Do you have a turf?", answer: "Yes, we are Valsad's only café with a full turf facility available for football and cricket." },
  { question: "Parking available?", answer: "Yes! We offer free parking for our guests." },
  { question: "Good for groups?", answer: "Absolutely! We are perfect for large groups, friends, and families with plenty of open seating." },
];

export const TURF_FAQS: FAQItem[] = [
  { question: "How do I book the turf?", answer: "You can book by calling us at 083203 52220 or submitting the booking request form on this page." },
  { question: "What sports are allowed?", answer: "The turf is optimized for Football, Cricket, fitness activities, and group training sessions." },
  { question: "Are there floodlights?", answer: "Yes, we have high-quality floodlights for evening and night matches." },
];

export const FEATURES = [
  { icon: <Sun className="w-6 h-6" />, title: "Open-Air Ambience", desc: "Fresh air and trendy lighting." },
  { icon: <Zap className="w-6 h-6" />, title: "Turf Facility", desc: "The only café + turf combo in Valsad." },
  { icon: <Utensils className="w-6 h-6" />, title: "Multi-Cuisine", desc: "From Maggi to Mexican, we have it all." },
  { icon: <Users className="w-6 h-6" />, title: "Youth Hub", desc: "The favorite hangout spot for students." },
  { icon: <Car className="w-6 h-6" />, title: "Free Parking", desc: "Hassle-free parking space." },
  { icon: <Music className="w-6 h-6" />, title: "Great Vibes", desc: "Upbeat music and chill atmosphere." },
];