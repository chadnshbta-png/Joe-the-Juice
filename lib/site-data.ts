// Content sourced from public/file.html + public/menu.html

export const HERO_STORY = {
  // Floating headline shown across frames 296–308
  headline: ["A CUP", "OF JOE"],
  // Alternating storytelling blocks shown across frames 324–480
  blocks: [
    {
      side: "left" as const,
      kicker: "01 — Crafted",
      title: "Made fresh,\nevery single cup",
      text: "No shortcuts. No compromise. Every drink is built by hand the moment you order it — the way it should be.",
    },
    {
      side: "right" as const,
      kicker: "02 — Sourced",
      title: "Real fruit,\nreal energy",
      text: "We pack each blend with whole ingredients so every sip actually does something for you. Taste you can feel.",
    },
    {
      side: "left" as const,
      kicker: "03 — Culture",
      title: "More than\na juice bar",
      text: "Music, people, energy. Joe is a place to belong — a daily ritual served with a beat and an attitude.",
    },
    {
      side: "right" as const,
      kicker: "04 — You",
      title: "Your moment,\nyour Joe",
      text: "Order ahead, skip the line, make it yours. From the first pour to the last drop — this one's on us to get right.",
    },
  ],
};

export const PRODUCTS = [
  {
    name: "Cup of Joe",
    tag: "Coffee & Tea",
    desc: "A clean, balanced espresso pour with deep roast character.",
    img: "/images/products/cup_of_joe.jpg",
  },
  {
    name: "Power Shake",
    tag: "Shakes",
    desc: "Banana, peanut, cocoa and a serious protein punch.",
    img: "/images/products/power_shake.jpg",
  },
  {
    name: "Avocado",
    tag: "Sandwiches",
    desc: "Smashed avocado, tomato and chilli on toasted bread.",
    img: "/images/products/avocado.jpg",
  },
  {
    name: "Tunacado",
    tag: "Sandwiches",
    desc: "The legend. Tuna, avocado, pesto, tomato — toasted to order.",
    img: "/images/products/tunacado.jpg",
  },
  {
    name: "Prince of Green",
    tag: "Signature Juices",
    desc: "Apple, kale, lemon and ginger. Green, mean and alive.",
    img: "/images/products/prince_of_green.jpg",
  },
  {
    name: "The Joe Combo",
    tag: "Combo Offers",
    desc: "A sandwich and a juice, priced to keep you moving.",
    img: "/images/products/group_178.png",
  },
];

export const MENU_CATEGORIES = [
  { name: "Combo Offers", count: "Save more", img: "/images/menu/combo.png" },
  { name: "Hot Picks!", count: "Fan favourites", img: "/images/menu/hot_picks.png" },
  { name: "Sandwiches", count: "Toasted to order", img: "/images/menu/sandwich.png" },
  { name: "Breakfast Bowls", count: "Start strong", img: "/images/menu/bowl.png" },
  { name: "Coffee & Tea", count: "The daily ritual", img: "/images/menu/coffee.png" },
  { name: "Functional Smoothies", count: "Built with benefits", img: "/images/menu/smoothie.png" },
  { name: "Signature Juices", count: "House blends", img: "/images/menu/signature_juice.png" },
  { name: "Juices", count: "Cold-pressed", img: "/images/menu/juice.png" },
  { name: "Shakes", count: "Thick & loaded", img: "/images/menu/shake.png" },
  { name: "Shots", count: "Quick & potent", img: "/images/menu/shot.png" },
  { name: "Water", count: "Stay hydrated", img: "/images/menu/water.png" },
  { name: "Snacks & Treats", count: "On the side", img: "/images/menu/snack.png" },
];

export const STORES = [
  {
    name: "Minneapolis Airport T1",
    area: "Concourse C — Airside",
    address: "4300 Glumack Drive, Space C-2020, St Paul",
    hours: "Closed until 04:30",
  },
  {
    name: "8 East Huron Street",
    area: "Magnificent Mile",
    address: "8 East Huron Street, Chicago",
    hours: "Closed until 06:00",
  },
  {
    name: "10 East Delaware Street",
    area: "Near North Side",
    address: "10 East Delaware Place, Chicago",
    hours: "Closed until 07:00",
  },
  {
    name: "980 North Michigan",
    area: "Gold Coast",
    address: "980 North Michigan Avenue, Chicago",
    hours: "Open now",
  },
  {
    name: "535 N McClurg Ct",
    area: "Streeterville",
    address: "535 N McClurg Ct, Chicago, IL 60611",
    hours: "Open now",
  },
  {
    name: "1801 Central Street",
    area: "Evanston",
    address: "1801 Central St, Evanston",
    hours: "Open now",
  },
];

export const FOOTER_GROUPS = [
  {
    title: "About",
    links: ["Culture", "Apply for a job", "Employee login", "Press kit"],
  },
  {
    title: "Explore",
    links: [
      "Food menu",
      "Allergens",
      "Ingredients",
      "Joe loyalty app",
      "Find a Store",
      "News",
    ],
  },
  {
    title: "Get help",
    links: ["Frequently Asked Questions", "Contact Us"],
  },
  {
    title: "Legal",
    links: [
      "Terms of Use",
      "Privacy Policies",
      "Compliance Documents",
      "Whistleblower",
    ],
  },
];

export const NAV_LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Most Popular", href: "#popular" },
  { label: "The App", href: "#app" },
  { label: "Stores", href: "#stores" },
];
