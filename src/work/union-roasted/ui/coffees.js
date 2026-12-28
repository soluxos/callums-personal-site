/*
 * The coffees in the captures of the site, in the site's own words. Only Verde Alto's own page was
 * captured, so only it has sizes, a full label and a story.
 */
export const VERDE_ALTO = {
  id: "verde-alto",
  name: "Verde Alto",
  origin: "Costa Rica",
  notes: "White peach, pear, honey",
  roast: 0,
  score: "85.5",
  price: "£12.35",
  sizes: [
    { price: "£12.35", label: "200g" },
    { price: "£49.50", label: "1kg" },
  ],
  title: "A creamy and luxurious cup",
  text: "A creamy and luxurious cup with notes of juicy white peach, soft pear and honey sweetness, grown in Costa Rica by a producer dedicated to quality and sustainable farming.",
  rows: [
    ["PRODUCED BY", "Cordero Family"],
    ["VARIETAL", "Catuai, Caturra"],
    ["PROCESS", "White Honey"],
    ["ALTITUDE", "1800masl"],
    ["QUALITY SCORE", "85.5"],
  ],
};

export const MORE_COFFEES = [
  {
    id: "banko-dhadhato",
    name: "Banko Dhadhato",
    origin: "Ethiopia",
    notes: "Raspberry jam, papaya, creamy",
    line: "Sweet and vibrant",
    label: ["Sweet and vibrant", "QUALITY SCORE : 87.0"],
    roast: 0,
    score: "87.0",
    price: "£9.95",
    nameSize: 25,
    rows: [],
  },
  {
    id: "bourbon-papayo",
    name: "Bourbon Papayo",
    origin: "Colombia",
    notes: "Mango, strawberry, toffee",
    line: "Sweet and complex profile",
    label: ["Sweet and complex profile", "QUALITY SCORE : 87.0"],
    roast: 0,
    score: "87.0",
    price: "£17.50",
    nameSize: 25,
    rows: [],
  },
  {
    id: "cordillera-de-fuego",
    name: "Cordillera de Fuego",
    origin: "Costa Rica",
    notes: "Baked apple, cinnamon crumble",
    line: "Sweet and spiced with flavours of baked apple and cinnamon crumble",
    label: ["Sweet and spiced with flavours of", "baked apple and cinnamon crumble"],
    roast: 0,
    score: "87.0",
    price: "£13.75",
    nameSize: 19,
    rows: [],
  },
];

export const COFFEES = [VERDE_ALTO, ...MORE_COFFEES];
