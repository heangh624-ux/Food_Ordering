const pictureFiles = import.meta.glob("./Picture/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

// បង្កើត object រក្សាទុកឈ្មោះ file ដូចជា "Rice.jpg", "burger.jpg"...
const pictures = Object.fromEntries(
  Object.entries(pictureFiles).map(([path, url]) => {
    const fileName = path.split("/").pop(); // យកតែឈ្មោះ file ដូចជា "Rice.jpg"
    return [fileName, url];
  }),
);

export const DELIVERY_FEE = 1.0;

export const INITIAL_FOODS = [
  {
    id: "F001",
    name: "Fried Rice",
    category: "Rice",
    price: 3.0,
    available: true,
    rating: 5,
    description:
      "Fragrant jasmine rice stir-fried with egg, scallions, carrots, and savory soy seasoning.",
    image: pictures["Rice.jpg"],
  },
  {
    id: "F002",
    name: "Beef Noodle",
    category: "Noodle",
    price: 4.0,
    available: true,
    rating: 5,
    description:
      "Tender sliced beef and fresh noodles in a rich, slow-simmered aromatic broth with herbs.",
    image: pictures["noodle.jpg"],
  },
  {
    id: "F003",
    name: "Chicken Burger",
    category: "Fast Food",
    price: 3.5,
    available: true,
    rating: 4,
    description:
      "Crispy golden chicken fillet with crisp lettuce, tomato, and house sauce on a toasted bun.",
    image: pictures["burger.jpg"],
  },
  {
    id: "F004",
    name: "Orange Juice",
    category: "Drink",
    price: 1.5,
    available: true,
    rating: 4,
    description:
      "Chilled, freshly squeezed sweet oranges served over ice for a refreshing boost.",
    image: pictures["orange.jpg"],
  },
  {
    id: "F005",
    name: "Pizza",
    category: "Fast Food",
    price: 7.0,
    available: false,
    rating: 4,
    description:
      "Wood-fired crust topped with tangy tomato sauce, melted mozzarella, and savory toppings.",
    image: pictures["pizza.jpg"],
  },
  {
    id: "F006",
    name: "Lok Lak Beef with Rice",
    category: "Rice",
    price: 4.25,
    available: true,
    rating: 5,
    description:
      "បាយឡុកឡាក់សាច់គោ — Stir-fried cubed beef tossed in savory pepper sauce over rice with lettuce, tomato, and lime-pepper dip.",
    image: pictures["Lok Lak Beef with Rice.jpg"],
  },
  {
    id: "F007",
    name: "Crab Fried Rice",
    category: "Rice",
    price: 3.75,
    available: true,
    rating: 4,
    description:
      "បាយឆាក្តាម — Fragrant fried rice wok-tossed with sweet crab meat, egg, scallions, and Kampot pepper.",
    image: pictures["Crab Fried Rice.jpg"],
  },
  {
    id: "F008",
    name: "Grilled Chicken Rice",
    category: "Rice",
    price: 3.0,
    available: true,
    rating: 4,
    description:
      "បាយសាច់មាន់ — Tender grilled chicken glazed with lemongrass and garlic over steamed rice with cucumber and soup.",
    image: pictures["Grilled Chicken Rice.jpg"],
  },
  {
    id: "F009",
    name: "Curry Noodle",
    category: "Noodle",
    price: 3.25,
    available: true,
    rating: 5,
    description:
      "ខោប៉ុន — Rice noodles served with creamy curry broth, shredded chicken or fish, bean sprouts, and herbs.",
    image: pictures["Coconut Curry Noodle.jpg"],
  },
  {
    id: "F010",
    name: "Kuy Teav Phnom Penh",
    category: "Noodle",
    price: 3.5,
    available: true,
    rating: 5,
    description:
      "គុយទាវភ្នំពេញ — Clear savory pork and bone broth with rice noodles, minced pork, shrimp, chives, and crispy shallots.",
    image: pictures["Kuy Teav Phnom Penh.jpg"],
  },
  {
    id: "F011",
    name: "Mee Katang",
    category: "Noodle",
    price: 3.6,
    available: true,
    rating: 4,
    description:
      "មីកាតាំង — Crispy golden egg noodles topped with rich savory pork, mushroom, and vegetable gravy.",
    image: pictures["Mee Katang.jpg"],
  },
  {
    id: "F012",
    name: "Lot Cha",
    category: "Noodle",
    price: 2.75,
    available: true,
    rating: 4,
    description:
      "ឡតឆា — Chewy short rice pin noodles stir-fried with bean sprouts, chives, egg, and sweet-savory soy glaze.",
    image: pictures["Lot Cha.jpg"],
  },
  {
    id: "F013",
    name: "Fried Beef Noodle",
    category: "Noodle",
    price: 3.85,
    available: false,
    rating: 4,
    description:
      "មីឆាសាច់គោ — Noodles stir-fried with aromatic Khmer kroeung spice paste, tender beef, and green beans.",
    image: pictures["Cha Kroeung Beef Noodle.jpg"],
  },
  {
    id: "F014",
    name: "Num Pang Sach Chrouk",
    category: "Fast Food",
    price: 2.25,
    available: true,
    rating: 5,
    description:
      "នំប៉័ងសាច់ជ្រូក — Toasted crusty baguette filled with cardamom-spiced roasted pork, herbs, and chili.",
    image: pictures["Num Pang Sach Chrouk.jpg"],
  },
  {
    id: "F015",
    name: "Khmer Fried Spring Rolls",
    category: "Fast Food",
    price: 2.5,
    available: true,
    rating: 4,
    description:
      "ត្រយ៉ — Crispy golden fried rolls filled with taro, glass noodles, and veggies, served with sweet chili sauce.",
    image: pictures["Khmer Fried Spring Rolls.jpg"],
  },
  {
    id: "F016",
    name: "Grilled Beef Skewers",
    category: "Fast Food",
    price: 3.0,
    available: true,
    rating: 5,
    description:
      "សាច់គោអាំង — Savory marinated beef skewers grilled over charcoal and served with tangy prahok or chili dipping sauce.",
    image: pictures["Grilled Beef Skewers.jpg"],
  },
  {
    id: "F017",
    name: "Chek Chien",
    category: "Fast Food",
    price: 1.5,
    available: true,
    rating: 4,
    description:
      "ចេកចៀន — Sweet ripe bananas coated in light sesame batter and fried crispy until golden brown.",
    image: pictures["Chek Chien.jpg"],
  },
  {
    id: "F018",
    name: "Teuk Ampou",
    category: "Drink",
    price: 1.5,
    available: true,
    rating: 4,
    description:
      "ទឹកអំពៅ — Freshly pressed sweet sugarcane juice served over ice with a hint of calamansi lime.",
    image: pictures["Teuk Ampou.jpg"],
  },
  {
    id: "F019",
    name: "Lemon Tea",
    category: "Drink",
    price: 1.6,
    available: true,
    rating: 4,
    description:
      "តែក្រូចឆ្មារ — Refreshing iced tea brightened with tangy Khmer calamansi lime and lightly sweetened.",
    image: pictures["Lemon Tea.jpg"],
  },
  {
    id: "F020",
    name: "Fresh Coconut Water",
    category: "Drink",
    price: 1.75,
    available: true,
    rating: 5,
    description:
      "ទឹកដូង — Chilled, naturally sweet young coconut water with soft coconut meat for a clean hydration boost.",
    image: pictures["Fresh Coconut Water.jpg"],
  },
];
