export const CATEGORIES = [
  { id: '1', label: 'Breakfast', icon: '🍳' },
  { id: '2', label: 'Lunch', icon: '🍔' },
  { id: '3', label: 'Dinner', icon: '🍲' },
  { id: '4', label: 'Snack', icon: '🍢' },
  { id: '5', label: 'Cuisine', icon: '🍛' },
  { id: '6', label: 'Smoothies', icon: '🥤' },
  { id: '7', label: 'Dessert', icon: '🧁' },
  { id: '8', label: 'More', icon: '⬛', color: '#7D9C3B' },
];

export const RECIPES = [
  {
    id: '1',
    title: 'Salmon with Asparagus',
    author: 'Chef Mario',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=400',
    time: 25,
    rating: 4.8,
    difficulty: 'Medium',
    servings: 2,
    category: 'Dinner',
    description: 'A healthy and delicious salmon dish served with crispy roasted asparagus and lemon butter sauce.',
    ingredients: [
      { name: 'Fresh Salmon', weight: '300g', tag: 'Protein', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=60&w=100' },
      { name: 'Asparagus', weight: '150g', tag: 'Fiber', image: 'https://images.unsplash.com/photo-1515471209610-dae1c9da3242?auto=format&fit=crop&q=60&w=100' },
      { name: 'Olive Oil', weight: '20g', tag: 'Fat', image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&q=60&w=100' }
    ]
  },
  {
    id: '2',
    title: 'Berry Smoothie Bowl',
    author: 'Healthy Life',
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&q=80&w=400',
    time: 10,
    rating: 4.5,
    difficulty: 'Easy',
    servings: 1,
    category: 'Breakfast',
    description: 'Refresh your morning with this vibrant berry bowl topped with granola and fresh mint.',
    ingredients: [
      { name: 'Mixed Berries', weight: '200g', tag: 'Fiber', image: 'https://images.unsplash.com/photo-1563203369-26f2e4a5ccf7?auto=format&fit=crop&q=60&w=100' },
      { name: 'Greek Yogurt', weight: '100g', tag: 'Protein', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=60&w=100' }
    ]
  },
  {
    id: '3',
    title: 'Classic Beef Burger',
    author: 'Grill Master',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
    time: 30,
    rating: 4.9,
    difficulty: 'Hard',
    servings: 4,
    category: 'Lunch',
    description: 'Juicy beef patty with melted cheese, caramelized onions, and our secret house sauce.',
    ingredients: [
      { name: 'Beef Patty', weight: '500g', tag: 'Protein', image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&q=60&w=100' },
      { name: 'Brioche Bun', weight: '200g', tag: 'Carb', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=60&w=100' }
    ]
  },
  {
    id: '4',
    title: 'Gourmet Dessert',
    author: 'Pastry Chef',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400',
    time: 45,
    rating: 4.7,
    difficulty: 'Hard',
    servings: 2,
    category: 'Dessert',
    fromTelegram: true,
    description: 'A sophisticated chocolate lava cake with raspberry coulis and vanilla bean ice cream.',
    ingredients: [
      { name: 'Dark Chocolate', weight: '150g', tag: 'Fat', image: 'https://images.unsplash.com/photo-1515037893149-de736009f2a4?auto=format&fit=crop&q=60&w=100' },
      { name: 'Sugar', weight: '50g', tag: 'Carb', image: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?auto=format&fit=crop&q=60&w=100' }
    ]
  }
];
