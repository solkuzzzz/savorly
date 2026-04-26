export const CATEGORIES = [
  { id: 'breakfast', label: 'Breakfast', icon: '🍳', bg: '#EEF4E0' },
  { id: 'lunch',     label: 'Lunch',     icon: '🥗', bg: '#FFF8E1' },
  { id: 'dinner',    label: 'Dinner',    icon: '🍽️', bg: '#FFF0ED' },
  { id: 'snack',     label: 'Snack',     icon: '🥨', bg: '#F0EEFF' },
  { id: 'cuisine',   label: 'Cuisine',   icon: '🍜', bg: '#E8F4FF' },
  { id: 'smoothies', label: 'Smoothies', icon: '🥤', bg: '#E5FFF9' },
  { id: 'dessert',   label: 'Dessert',   icon: '🧁', bg: '#FFF0FA' },
  { id: 'more',      label: 'More',      icon: '···', bg: '__ACCENT__', dark: true },
];

export const RECIPES = [
  {
    id: 1, name: 'Spaghetti Carbonara', category: 'dinner',
    time: 30, difficulty: 'Medium', servings: 4, rating: 4.8,
    description: 'Creamy Roman pasta with guanciale, egg yolk, Pecorino Romano and cracked black pepper.',
    thumbBg: '#FDEBD0', img: 'https://picsum.photos/id/292/400/300',
    ingredients: [
      { name: 'Spaghetti',       amount: '400 g',    tags: ['Carbs'] },
      { name: 'Guanciale',       amount: '200 g',    tags: ['Protein', 'Fat'] },
      { name: 'Egg yolks',       amount: '4 pcs',    tags: ['Protein', 'Fat'] },
      { name: 'Pecorino Romano', amount: '100 g',    tags: ['Protein'] },
      { name: 'Black pepper',    amount: 'to taste', tags: [] },
    ],
    trending: true, fromTelegram: false,
  },
  {
    id: 2, name: 'Greek Salad', category: 'lunch',
    time: 10, difficulty: 'Easy', servings: 2, rating: 4.3,
    description: 'Crisp cucumber, ripe tomatoes, olives, red onion and feta in a lemon-herb dressing.',
    thumbBg: '#E8F4E2', img: 'https://picsum.photos/id/429/400/300',
    ingredients: [
      { name: 'Cucumber',        amount: '1 whole', tags: ['Carbs'] },
      { name: 'Cherry tomatoes', amount: '200 g',   tags: ['Carbs'] },
      { name: 'Feta cheese',     amount: '150 g',   tags: ['Protein', 'Fat'] },
      { name: 'Kalamata olives', amount: '80 g',    tags: ['Fat'] },
    ],
    trending: false, fromTelegram: true,
  },
  {
    id: 3, name: 'Avocado Toast', category: 'breakfast',
    time: 15, difficulty: 'Easy', servings: 1, rating: 4.7,
    description: 'Smashed avocado on sourdough with chili flakes, lemon zest and a perfectly poached egg.',
    thumbBg: '#EBF5E0', img: 'https://picsum.photos/id/493/400/300',
    ingredients: [
      { name: 'Sourdough bread', amount: '2 slices', tags: ['Carbs'] },
      { name: 'Ripe avocado',    amount: '1 whole',  tags: ['Fat'] },
      { name: 'Eggs',            amount: '2 pcs',    tags: ['Protein'] },
      { name: 'Lemon',           amount: '½ pcs',    tags: [] },
    ],
    trending: true, fromTelegram: false,
  },
  {
    id: 4, name: 'Chicken Tikka Masala', category: 'dinner',
    time: 50, difficulty: 'Hard', servings: 4, rating: 4.9,
    description: 'Tender marinated chicken in a rich, aromatic tomato-cream sauce. Best served with warm naan.',
    thumbBg: '#FDDEC8', img: 'https://picsum.photos/id/827/400/300',
    ingredients: [
      { name: 'Chicken breast', amount: '600 g',  tags: ['Protein'] },
      { name: 'Tomato puree',   amount: '400 g',  tags: ['Carbs'] },
      { name: 'Heavy cream',    amount: '200 ml', tags: ['Fat'] },
      { name: 'Garam masala',   amount: '2 tsp',  tags: [] },
      { name: 'Fresh ginger',   amount: '30 g',   tags: [] },
    ],
    trending: true, fromTelegram: false,
  },
  {
    id: 5, name: 'Mushroom Risotto', category: 'dinner',
    time: 40, difficulty: 'Medium', servings: 3, rating: 4.6,
    description: 'Velvety Arborio rice slow-cooked with porcini, shallots, white wine and Parmesan.',
    thumbBg: '#EDE5F4', img: 'https://picsum.photos/id/999/400/300',
    ingredients: [
      { name: 'Arborio rice',      amount: '300 g',  tags: ['Carbs'] },
      { name: 'Porcini mushrooms', amount: '200 g',  tags: ['Protein'] },
      { name: 'Parmesan',          amount: '80 g',   tags: ['Fat'] },
      { name: 'White wine',        amount: '150 ml', tags: [] },
    ],
    trending: false, fromTelegram: false,
  },
  {
    id: 6, name: 'Banana Pancakes', category: 'breakfast',
    time: 20, difficulty: 'Easy', servings: 2, rating: 4.4,
    description: 'Fluffy two-ingredient pancakes with ripe banana and egg. Naturally sweet, gluten-free.',
    thumbBg: '#FFF5D6', img: 'https://picsum.photos/id/431/400/300',
    ingredients: [
      { name: 'Ripe banana', amount: '2 pcs', tags: ['Carbs'] },
      { name: 'Eggs',        amount: '4 pcs', tags: ['Protein', 'Fat'] },
      { name: 'Cinnamon',    amount: '½ tsp', tags: [] },
    ],
    trending: false, fromTelegram: true,
  },
  {
    id: 7, name: 'Salmon Teriyaki', category: 'dinner',
    time: 25, difficulty: 'Medium', servings: 2, rating: 4.5,
    description: 'Glazed salmon fillet with homemade teriyaki sauce and steamed jasmine rice.',
    thumbBg: '#FFE5DC', img: 'https://picsum.photos/id/139/400/300',
    ingredients: [
      { name: 'Salmon fillet', amount: '400 g',  tags: ['Protein', 'Fat'] },
      { name: 'Soy sauce',     amount: '4 tbsp', tags: [] },
      { name: 'Mirin',         amount: '3 tbsp', tags: ['Carbs'] },
      { name: 'Jasmine rice',  amount: '200 g',  tags: ['Carbs'] },
    ],
    trending: true, fromTelegram: false,
  },
  {
    id: 8, name: 'Mango Smoothie Bowl', category: 'smoothies',
    time: 10, difficulty: 'Easy', servings: 1, rating: 4.2,
    description: 'Thick blended mango with coconut milk, topped with granola and fresh berries.',
    thumbBg: '#FFF0D0', img: 'https://picsum.photos/id/312/400/300',
    ingredients: [
      { name: 'Frozen mango',  amount: '300 g',  tags: ['Carbs'] },
      { name: 'Coconut milk',  amount: '100 ml', tags: ['Fat'] },
      { name: 'Granola',       amount: '50 g',   tags: ['Carbs'] },
      { name: 'Fresh berries', amount: '80 g',   tags: ['Carbs'] },
    ],
    trending: false, fromTelegram: false,
  },
];

export const TELEGRAM_RECIPE = {
  id: 99, name: "Mom's Borscht", category: 'dinner',
  time: 90, difficulty: 'Medium', servings: 6,
  description: 'Traditional Ukrainian beet soup with cabbage, potatoes and a dollop of sour cream.',
  thumbBg: '#FFE0E0', img: 'https://picsum.photos/id/102/400/300',
  ingredients: [
    { name: 'Beets',           amount: '3 large', tags: ['Carbs'] },
    { name: 'White cabbage',   amount: '300 g',   tags: ['Carbs'] },
    { name: 'Beef bone broth', amount: '2 L',     tags: ['Protein'] },
    { name: 'Sour cream',      amount: '200 g',   tags: ['Fat'] },
  ],
  fromTelegram: true,
};

export const THEMES = {
  sage: {
    accent:      '#7B9E3A',
    accentDark:  '#5E7A2A',
    accentLight: '#EEF4E0',
    accentMid:   '#C5D99B',
    name: 'Sage Green',
  },
  forest: {
    accent:      '#2D6A4F',
    accentDark:  '#1E4D38',
    accentLight: '#DFF0E8',
    accentMid:   '#9DCDB8',
    name: 'Forest',
  },
  terracotta: {
    accent:      '#C2664A',
    accentDark:  '#A0513A',
    accentLight: '#F7EAE5',
    accentMid:   '#E5B5A4',
    name: 'Terracotta',
  },
};
