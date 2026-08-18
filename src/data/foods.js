// =====================================================
// FOOD CATEGORIES
// =====================================================

export const categories = [
  {
    id: 1,
    name: "Pizza",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=85",
  },

  {
    id: 2,
    name: "Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=85",
  },

  {
    id: 3,
    name: "Biryani",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=85",
  },

  {
    id: 4,
    name: "South Indian",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=600&q=85",
  },

  {
    id: 5,
    name: "Chinese",
    image:
      "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=600&q=85",
  },

  {
    id: 6,
    name: "Desserts",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=85",
  },

  {
    id: 7,
    name: "Healthy",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=85",
  },

  {
    id: 8,
    name: "Drinks",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=600&q=85",
  },
];


// =====================================================
// FOOD ITEMS
// =====================================================

export const foods = [

  // ===================================================
  // URBAN SPICE - RESTAURANT 1
  // ===================================================

  {
    id: 1,
    restaurantId: 1,
    name: "Chicken Biryani",
    category: "Biryani",
    price: 249,
    rating: 4.8,
    veg: false,
    description:
      "Aromatic basmati rice cooked with tender chicken and rich Indian spices.",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 2,
    restaurantId: 1,
    name: "Paneer Biryani",
    category: "Biryani",
    price: 219,
    rating: 4.7,
    veg: true,
    description:
      "Flavorful basmati rice with paneer, vegetables and aromatic spices.",
    image:
      "https://images.unsplash.com/photo-1631515242808-497c3fbd3972?auto=format&fit=crop&w=800&q=85",
  },

  {
  id: 7,
  name: "Mutton Biryani",
  category: "Biryani",
  price: 349,
  rating: 4.8,
  veg: false,
  description:
    "Fragrant basmati rice cooked with tender mutton, aromatic spices and saffron.",
  image:
    "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=85",
},

  // ===================================================
  // BURGER YARD - RESTAURANT 2
  // ===================================================

  {
    id: 4,
    restaurantId: 2,
    name: "Classic Chicken Burger",
    category: "Burger",
    price: 199,
    rating: 4.6,
    veg: false,
    description:
      "Crispy chicken patty with fresh lettuce, cheese and signature sauce.",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 5,
    restaurantId: 2,
    name: "Veg Cheese Burger",
    category: "Burger",
    price: 159,
    rating: 4.5,
    veg: true,
    description:
      "Crispy veggie patty topped with cheese, lettuce and fresh vegetables.",
    image:
      "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 6,
    restaurantId: 2,
    name: "Double Cheese Burger",
    category: "Burger",
    price: 229,
    rating: 4.8,
    veg: true,
    description:
      "Loaded burger with double cheese, crispy patty and special sauce.",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=85",
  },


  // ===================================================
  // BELLA NAPOLI - RESTAURANT 3
  // ===================================================

  {
    id: 7,
    restaurantId: 3,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    rating: 4.7,
    veg: true,
    description:
      "Classic Italian pizza with tomato sauce, mozzarella and fresh basil.",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 8,
    restaurantId: 3,
    name: "Chicken Pepperoni Pizza",
    category: "Pizza",
    price: 329,
    rating: 4.8,
    veg: false,
    description:
      "Cheesy pizza topped with pepperoni, herbs and rich tomato sauce.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 9,
    restaurantId: 3,
    name: "Farmhouse Pizza",
    category: "Pizza",
    price: 299,
    rating: 4.6,
    veg: true,
    description:
      "Fresh vegetables, mushrooms, capsicum and mozzarella on a crispy base.",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=85",
  },


  // ===================================================
  // GREEN BOWL - RESTAURANT 4
  // ===================================================

  {
    id: 10,
    restaurantId: 4,
    name: "Fresh Garden Salad",
    category: "Healthy",
    price: 179,
    rating: 4.8,
    veg: true,
    description:
      "Fresh seasonal vegetables served with a light and healthy dressing.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 11,
    restaurantId: 4,
    name: "Avocado Bowl",
    category: "Healthy",
    price: 249,
    rating: 4.9,
    veg: true,
    description:
      "Nutritious avocado, greens, vegetables and grains in a healthy bowl.",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=85",
  },


  // ===================================================
  // DRAGON WOK - RESTAURANT 5
  // ===================================================

  {
    id: 12,
    restaurantId: 5,
    name: "Hakka Noodles",
    category: "Chinese",
    price: 189,
    rating: 4.5,
    veg: true,
    description:
      "Stir-fried noodles tossed with fresh vegetables and Asian sauces.",
    image:
      "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 13,
    restaurantId: 5,
    name: "Chicken Noodles",
    category: "Chinese",
    price: 229,
    rating: 4.7,
    veg: false,
    description:
      "Wok-tossed noodles with tender chicken and flavorful Chinese sauces.",
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=85",
  },


  // ===================================================
  // SWEET THEORY - RESTAURANT 6
  // ===================================================

  {
    id: 14,
    restaurantId: 6,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 149,
    rating: 4.8,
    veg: true,
    description:
      "Rich and moist chocolate cake topped with creamy chocolate frosting.",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 15,
    restaurantId: 6,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 119,
    rating: 4.7,
    veg: true,
    description:
      "Warm and fudgy chocolate brownie with a rich chocolate flavor.",
    image:
      "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=800&q=85",
  },


  // ===================================================
  // MADRAS TIFFIN HOUSE - RESTAURANT 7
  // ===================================================

  {
    id: 16,
    restaurantId: 7,
    name: "Masala Dosa",
    category: "South Indian",
    price: 129,
    rating: 4.8,
    veg: true,
    description:
      "Crispy dosa filled with flavorful potato masala served with chutney and sambar.",
    image:
      "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 17,
    restaurantId: 7,
    name: "Idli Sambar",
    category: "South Indian",
    price: 99,
    rating: 4.7,
    veg: true,
    description:
      "Soft steamed idlis served with hot sambar and fresh coconut chutney.",
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 18,
    restaurantId: 7,
    name: "Medu Vada",
    category: "South Indian",
    price: 109,
    rating: 4.6,
    veg: true,
    description:
      "Crispy South Indian lentil fritters served with sambar and chutney.",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85",
  },


  // ===================================================
  // FRESH SIP CAFE - RESTAURANT 8
  // ===================================================

  {
    id: 19,
    restaurantId: 8,
    name: "Fresh Mango Juice",
    category: "Drinks",
    price: 99,
    rating: 4.7,
    veg: true,
    description:
      "Refreshing mango juice made with fresh ripe mangoes.",
    image:
      "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 20,
    restaurantId: 8,
    name: "Fresh Orange Juice",
    category: "Drinks",
    price: 89,
    rating: 4.6,
    veg: true,
    description:
      "Freshly squeezed orange juice packed with natural citrus flavor.",
    image:
      "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=800&q=85",
  },

  {
    id: 21,
    restaurantId: 8,
    name: "Cold Coffee",
    category: "Drinks",
    price: 129,
    rating: 4.8,
    veg: true,
    description:
      "Smooth chilled coffee blended with milk and a touch of sweetness.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85",
  },
];