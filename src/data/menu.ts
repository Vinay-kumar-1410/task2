export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
  description?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export const MENU_ITEMS: MenuItem[] = [
  // Coffee
  { id: "espresso", name: "Espresso", price: 120, category: "Coffee", emoji: "☕", description: "Rich & bold single shot" },
  { id: "latte", name: "Latte", price: 180, category: "Coffee", emoji: "☕", description: "Smooth espresso with steamed milk" },
  { id: "cappuccino", name: "Cappuccino", price: 170, category: "Coffee", emoji: "☕", description: "Espresso, steamed milk & foam" },
  { id: "cold-brew", name: "Cold Brew", price: 200, category: "Coffee", emoji: "🧊", description: "Slow-steeped for 24 hours" },

  // Snacks
  { id: "sandwich", name: "Sandwich", price: 150, category: "Snacks", emoji: "🥪", description: "Grilled veggie club sandwich" },
  { id: "burger", name: "Burger", price: 220, category: "Snacks", emoji: "🍔", description: "Classic café-style burger" },
  { id: "fries", name: "Fries", price: 120, category: "Snacks", emoji: "🍟", description: "Crispy golden french fries" },
  { id: "pastry", name: "Pastry", price: 100, category: "Snacks", emoji: "🥐", description: "Freshly baked butter pastry" },
  { id: "samosa", name: "Samosa", price: 60, category: "Snacks", emoji: "🔺", description: "Spiced potato samosa (2 pcs)" },

  // Cakes
  { id: "chocolate-cake", name: "Chocolate Cake", price: 800, category: "Cakes", emoji: "🎂", description: "Rich Belgian chocolate layers" },
  { id: "black-forest", name: "Black Forest Cake", price: 900, category: "Cakes", emoji: "🍰", description: "Cherry & cream classic" },
  { id: "red-velvet", name: "Red Velvet Cake", price: 950, category: "Cakes", emoji: "❤️", description: "Cream cheese frosted velvet" },
  { id: "custom-cake", name: "Custom Cake", price: 1500, category: "Cakes", emoji: "✨", description: "Design your dream cake" },

  // Fresh Fruit Juices
  { id: "orange", name: "Orange Juice", price: 100, category: "Juices", emoji: "🍊" },
  { id: "mango", name: "Mango Juice", price: 120, category: "Juices", emoji: "🥭" },
  { id: "apple", name: "Apple Juice", price: 110, category: "Juices", emoji: "🍎" },
  { id: "pineapple", name: "Pineapple Juice", price: 100, category: "Juices", emoji: "🍍" },
  { id: "watermelon", name: "Watermelon Juice", price: 90, category: "Juices", emoji: "🍉" },
  { id: "papaya", name: "Papaya Juice", price: 90, category: "Juices", emoji: "🫒" },
  { id: "banana", name: "Banana Shake", price: 110, category: "Juices", emoji: "🍌" },
  { id: "grape", name: "Grape Juice", price: 120, category: "Juices", emoji: "🍇" },
  { id: "pomegranate", name: "Pomegranate Juice", price: 130, category: "Juices", emoji: "🫐" },
  { id: "guava", name: "Guava Juice", price: 90, category: "Juices", emoji: "🍈" },
  { id: "strawberry", name: "Strawberry Juice", price: 130, category: "Juices", emoji: "🍓" },
  { id: "kiwi", name: "Kiwi Juice", price: 140, category: "Juices", emoji: "🥝" },
  { id: "lemon", name: "Lemon Juice", price: 70, category: "Juices", emoji: "🍋" },
  { id: "mixed-fruit", name: "Mixed Fruit Juice", price: 150, category: "Juices", emoji: "🥤" },
  { id: "seasonal", name: "Seasonal Special", price: 130, category: "Juices", emoji: "🌿" },

  // Soft Drinks
  { id: "coke", name: "Coke", price: 50, category: "Soft Drinks", emoji: "🥤" },
  { id: "pepsi", name: "Pepsi", price: 50, category: "Soft Drinks", emoji: "🥤" },
  { id: "sprite", name: "Sprite", price: 50, category: "Soft Drinks", emoji: "🥤" },

  // Water
  { id: "cold-water", name: "Cold Water Bottle", price: 30, category: "Water", emoji: "💧" },
  { id: "normal-water", name: "Normal Water Bottle", price: 20, category: "Water", emoji: "💧" },
];

export const CATEGORIES = ["All", "Coffee", "Snacks", "Cakes", "Juices", "Soft Drinks", "Water"];
