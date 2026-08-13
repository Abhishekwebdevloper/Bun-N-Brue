export const menu = [
  {
    id: "burger-classic",
    name: "Classic Bun",
    category: "BURGERS",
    description: "Our signature smashed patty with melted cheese, house sauce, and fresh lettuce.",
    price: 199,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    vegetarian: false,
    popular: true
  },
  {
    id: "burger-veg",
    name: "Crispy Veg Bun",
    category: "BURGERS",
    description: "Crunchy potato and herb patty with spicy mayo and fresh veggies.",
    price: 149,
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop",
    vegetarian: true,
    popular: true
  },
  {
    id: "coffee-latte",
    name: "Signature Latte",
    category: "COFFEE",
    description: "Rich espresso blended with velvety steamed milk and a light layer of foam.",
    price: 129,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1200&auto=format&fit=crop",
    vegetarian: true,
    popular: true
  },
  {
    id: "coffee-mocha",
    name: "Dark Chocolate Mocha",
    category: "COFFEE",
    description: "Espresso combined with bittersweet mocha sauce and steamed milk.",
    price: 159,
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1200&auto=format&fit=crop",
    vegetarian: true,
    popular: false
  },
  {
    id: "pizza-margherita",
    name: "Margherita Pizza",
    category: "PIZZA",
    description: "Classic tomato sauce, fresh mozzarella, and basil on a thin crust.",
    price: 249,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
    vegetarian: true,
    popular: true
  },
  {
    id: "fries-loaded",
    name: "Loaded Cheese Fries",
    category: "FRIES",
    description: "Crispy golden fries topped with melted cheese and jalapeños.",
    price: 179,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1200&auto=format&fit=crop",
    vegetarian: true,
    popular: false
  },
  {
    id: "shake-oreo",
    name: "Oreo Mudshake",
    category: "SHAKES",
    description: "Thick creamy shake blended with crushed Oreos and chocolate drizzle.",
    price: 189,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75bf699?q=80&w=1200&auto=format&fit=crop",
    vegetarian: true,
    popular: true
  },
  {
    id: "dessert-brownie",
    name: "Sizzling Brownie",
    category: "DESSERTS",
    description: "Warm chocolate brownie served with vanilla ice cream and hot fudge.",
    price: 219,
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop",
    vegetarian: true,
    popular: false
  }
];

export const getCategories = () => {
  return [...new Set(menu.map(item => item.category))];
};
