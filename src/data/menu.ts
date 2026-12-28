import type {
  MenuItem,
  MenuCategoryOption,
} from "../types/menu";

export const menuCategories: MenuCategoryOption[] = [
  { id: "all", label: "All" },
  { id: "coffee", label: "Coffee" },
  { id: "refreshers", label: "Tea & Refreshers" },
  { id: "brunch", label: "Brunch" },
  { id: "bakery", label: "Bakery" },
];

export const menuItems: MenuItem[] = [
  // Coffee
  {
    id: "espresso",
    name: "Espresso",
    description:
      "A rich, concentrated shot of specialty coffee.",
    price: 160,
    category: "coffee",
    vegetarian: true,
  },
  {
    id: "americano",
    name: "Americano",
    description:
      "Smooth espresso balanced with hot water.",
    price: 180,
    category: "coffee",
    vegetarian: true,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description:
      "Espresso with silky milk and a cloud of foam.",
    price: 210,
    category: "coffee",
    vegetarian: true,
  },
  {
    id: "flat-white",
    name: "Flat White",
    description:
      "Double espresso with velvety steamed milk.",
    price: 230,
    category: "coffee",
    vegetarian: true,
  },
  {
    id: "bloom-latte",
    name: "Signature Bloom Latte",
    description:
      "Espresso, vanilla and a delicate floral finish.",
    price: 260,
    category: "coffee",
    vegetarian: true,
    signature: true,
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    description:
      "Slow-steeped for a smooth, refreshing finish.",
    price: 240,
    category: "coffee",
    vegetarian: true,
  },
  {
    id: "mocha",
    name: "Mocha",
    description:
      "Rich chocolate, espresso and steamed milk.",
    price: 250,
    category: "coffee",
    vegetarian: true,
  },
  {
    id: "iced-latte",
    name: "Iced Latte",
    description:
      "Fresh espresso poured over chilled milk and ice.",
    price: 230,
    category: "coffee",
    vegetarian: true,
  },

  // Tea & Refreshers
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    description:
      "Earthy Japanese green tea with creamy milk.",
    price: 280,
    category: "refreshers",
    vegetarian: true,
    signature: true,
  },
  {
    id: "chamomile-tea",
    name: "Chamomile Tea",
    description:
      "A gentle floral infusion for quieter moments.",
    price: 180,
    category: "refreshers",
    vegetarian: true,
  },
  {
    id: "peach-iced-tea",
    name: "Peach Iced Tea",
    description:
      "Refreshing black tea with sweet peach notes.",
    price: 210,
    category: "refreshers",
    vegetarian: true,
  },
  {
    id: "mint-lemonade",
    name: "Mint Lemonade",
    description:
      "Fresh lemon, mint and a sparkling finish.",
    price: 190,
    category: "refreshers",
    vegetarian: true,
  },

  // Brunch
  {
    id: "avocado-toast",
    name: "Avocado Toast",
    description:
      "Smashed avocado, sourdough, cherry tomatoes and herbs.",
    price: 340,
    category: "brunch",
    vegetarian: true,
    signature: true,
  },
  {
    id: "mushroom-toast",
    name: "Creamy Mushroom Toast",
    description:
      "Garlic mushrooms and creamy sauce on toasted sourdough.",
    price: 320,
    category: "brunch",
    vegetarian: true,
  },
  {
    id: "scrambled-eggs",
    name: "Soft Scrambled Eggs",
    description:
      "Creamy scrambled eggs, buttered toast and fresh greens.",
    price: 280,
    category: "brunch",
    vegetarian: false,
  },
  {
    id: "pancakes",
    name: "Berry Pancakes",
    description:
      "Fluffy eggless pancakes with berries and maple syrup.",
    price: 360,
    category: "brunch",
    vegetarian: true,
    signature: true,
  },
  {
    id: "grilled-cheese",
    name: "Grilled Cheese",
    description:
      "Golden sourdough with melted cheese and herb butter.",
    price: 290,
    category: "brunch",
    vegetarian: true,
  },
  {
    id: "chicken-sandwich",
    name: "Grilled Chicken Sandwich",
    description:
      "Grilled chicken, fresh lettuce and house-made dressing.",
    price: 380,
    category: "brunch",
    vegetarian: false,
  },

  // Bakery
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    description:
      "Flaky, golden layers of buttery goodness.",
    price: 150,
    category: "bakery",
    vegetarian: false,
  },
  {
    id: "chocolate-croissant",
    name: "Pain au Chocolat",
    description:
      "Delicate pastry filled with rich dark chocolate.",
    price: 190,
    category: "bakery",
    vegetarian: false,
  },
  {
    id: "cinnamon-roll",
    name: "Cinnamon Roll",
    description:
      "Soft eggless dough, cinnamon sugar and vanilla glaze.",
    price: 210,
    category: "bakery",
    vegetarian: true,
    signature: true,
  },
  {
    id: "banana-bread",
    name: "Banana Bread",
    description:
      "A moist, eggless slice of homemade banana bread.",
    price: 170,
    category: "bakery",
    vegetarian: true,
  },
  {
    id: "chocolate-cookie",
    name: "Chocolate Chunk Cookie",
    description:
      "A warm eggless cookie with generous chocolate chunks.",
    price: 150,
    category: "bakery",
    vegetarian: true,
  },
];