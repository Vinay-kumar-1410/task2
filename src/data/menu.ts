// Menu item images
import espressoImg from "@/assets/menu/espresso.jpg";
import latteImg from "@/assets/menu/latte.jpg";
import cappuccinoImg from "@/assets/menu/cappuccino.jpg";
import coldBrewImg from "@/assets/menu/cold-brew.jpg";
import sandwichImg from "@/assets/menu/sandwich.jpg";
import burgerImg from "@/assets/menu/burger.jpg";
import friesImg from "@/assets/menu/fries.jpg";
import pastryImg from "@/assets/menu/pastry.jpg";
import samosaImg from "@/assets/menu/samosa.jpg";
import chocolateCakeImg from "@/assets/menu/chocolate-cake.jpg";
import blackForestImg from "@/assets/menu/black-forest.jpg";
import redVelvetImg from "@/assets/menu/red-velvet.jpg";
import customCakeImg from "@/assets/menu/custom-cake.jpg";
import orangeJuiceImg from "@/assets/menu/orange-juice.jpg";
import mangoJuiceImg from "@/assets/menu/mango-juice.jpg";
import mixedJuiceImg from "@/assets/menu/mixed-juice.jpg";
import softDrinkImg from "@/assets/menu/soft-drink.jpg";
import waterBottleImg from "@/assets/menu/water-bottle.jpg";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  emoji: string;
  image?: string;
  description?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export const MENU_ITEMS: MenuItem[] = [
  // Coffee
  { id: "espresso", name: "Espresso", price: 120, category: "Coffee", emoji: "☕", image: espressoImg, description: "Rich & bold single shot" },
  { id: "latte", name: "Latte", price: 180, category: "Coffee", emoji: "☕", image: latteImg, description: "Smooth espresso with steamed milk" },
  { id: "cappuccino", name: "Cappuccino", price: 170, category: "Coffee", emoji: "☕", image: cappuccinoImg, description: "Espresso, steamed milk & foam" },
  { id: "cold-brew", name: "Cold Brew", price: 200, category: "Coffee", emoji: "🧊", image: coldBrewImg, description: "Slow-steeped for 24 hours" },
  { id: "mocha", name: "Mocha", price: 210, category: "Coffee", emoji: "☕", image: latteImg, description: "Espresso with chocolate & milk" },
  { id: "cold-coffee", name: "Cold Coffee", price: 160, category: "Coffee", emoji: "🧊", image: coldBrewImg, description: "Chilled blended coffee" },

  // Tea
  { id: "green-tea", name: "Green Tea", price: 80, category: "Tea", emoji: "🍵", description: "Light & refreshing green tea" },
  { id: "black-tea", name: "Black Tea", price: 60, category: "Tea", emoji: "🍵", description: "Classic strong black tea" },
  { id: "masala-tea", name: "Masala Tea", price: 50, category: "Tea", emoji: "🍵", description: "Spiced Indian chai" },
  { id: "lemon-tea", name: "Lemon Tea", price: 70, category: "Tea", emoji: "🍋", description: "Zesty lemon-infused tea" },

  // Snacks
  { id: "sandwich", name: "Sandwich", price: 150, category: "Snacks", emoji: "🥪", image: sandwichImg, description: "Grilled veggie club sandwich" },
  { id: "burger", name: "Burger", price: 220, category: "Snacks", emoji: "🍔", image: burgerImg, description: "Classic café-style burger" },
  { id: "fries", name: "Fries", price: 120, category: "Snacks", emoji: "🍟", image: friesImg, description: "Crispy golden french fries" },
  { id: "pastry", name: "Pastry", price: 100, category: "Snacks", emoji: "🥐", image: pastryImg, description: "Freshly baked butter pastry" },
  { id: "samosa", name: "Samosa", price: 60, category: "Snacks", emoji: "🔺", image: samosaImg, description: "Spiced potato samosa (2 pcs)" },
  { id: "pizza", name: "Pizza Slice", price: 180, category: "Snacks", emoji: "🍕", image: sandwichImg, description: "Cheesy loaded pizza slice" },
  { id: "cookies", name: "Cookies", price: 90, category: "Snacks", emoji: "🍪", image: pastryImg, description: "Choco-chip cookies (3 pcs)" },

  // Cakes
  { id: "chocolate-cake", name: "Chocolate Cake", price: 800, category: "Cakes", emoji: "🎂", image: chocolateCakeImg, description: "Rich Belgian chocolate layers" },
  { id: "black-forest", name: "Black Forest Cake", price: 900, category: "Cakes", emoji: "🍰", image: blackForestImg, description: "Cherry & cream classic" },
  { id: "red-velvet", name: "Red Velvet Cake", price: 950, category: "Cakes", emoji: "❤️", image: redVelvetImg, description: "Cream cheese frosted velvet" },
  { id: "custom-cake", name: "Custom Cake", price: 1500, category: "Cakes", emoji: "✨", image: customCakeImg, description: "Design your dream cake" },

  // Fresh Fruit Juices
  { id: "orange", name: "Orange Juice", price: 100, category: "Juices", emoji: "🍊", image: orangeJuiceImg },
  { id: "mango", name: "Mango Juice", price: 120, category: "Juices", emoji: "🥭", image: mangoJuiceImg },
  { id: "apple", name: "Apple Juice", price: 110, category: "Juices", emoji: "🍎", image: mixedJuiceImg },
  { id: "pineapple", name: "Pineapple Juice", price: 100, category: "Juices", emoji: "🍍", image: mixedJuiceImg },
  { id: "watermelon", name: "Watermelon Juice", price: 90, category: "Juices", emoji: "🍉", image: mixedJuiceImg },
  { id: "papaya", name: "Papaya Juice", price: 90, category: "Juices", emoji: "🫒", image: mixedJuiceImg },
  { id: "banana", name: "Banana Shake", price: 110, category: "Juices", emoji: "🍌", image: mangoJuiceImg },
  { id: "grape", name: "Grape Juice", price: 120, category: "Juices", emoji: "🍇", image: mixedJuiceImg },
  { id: "pomegranate", name: "Pomegranate Juice", price: 130, category: "Juices", emoji: "🫐", image: mixedJuiceImg },
  { id: "guava", name: "Guava Juice", price: 90, category: "Juices", emoji: "🍈", image: mixedJuiceImg },
  { id: "strawberry", name: "Strawberry Juice", price: 130, category: "Juices", emoji: "🍓", image: mixedJuiceImg },
  { id: "kiwi", name: "Kiwi Juice", price: 140, category: "Juices", emoji: "🥝", image: mixedJuiceImg },
  { id: "lemon", name: "Lemon Juice", price: 70, category: "Juices", emoji: "🍋", image: orangeJuiceImg },
  { id: "mixed-fruit", name: "Mixed Fruit Juice", price: 150, category: "Juices", emoji: "🥤", image: mixedJuiceImg },
  { id: "seasonal", name: "Seasonal Special", price: 130, category: "Juices", emoji: "🌿", image: mixedJuiceImg },

  // Soft Drinks
  { id: "coke", name: "Coke", price: 50, category: "Soft Drinks", emoji: "🥤", image: softDrinkImg },
  { id: "pepsi", name: "Pepsi", price: 50, category: "Soft Drinks", emoji: "🥤", image: softDrinkImg },
  { id: "sprite", name: "Sprite", price: 50, category: "Soft Drinks", emoji: "🥤", image: softDrinkImg },

  // Water
  { id: "cold-water", name: "Cold Water Bottle", price: 30, category: "Water", emoji: "💧", image: waterBottleImg },
  { id: "normal-water", name: "Normal Water Bottle", price: 20, category: "Water", emoji: "💧", image: waterBottleImg },
];

export const CATEGORIES = ["All", "Coffee", "Tea", "Snacks", "Cakes", "Juices", "Soft Drinks", "Water"];
