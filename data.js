/* Cornerstone Collection — product catalog (demo data) */
const PRODUCTS = [
  {
    id: "cs-001",
    name: "Tailored Wool Coat",
    desc: "Structured double-breasted coat in brushed wool",
    category: "Outerwear",
    price: 328,
    oldPrice: 390,
    tag: "Bestseller",
    dateAdded: 5,
    sales: 980,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Ink", hex: "#1c1a17" }, { name: "Stone", hex: "#cfc8ba" }],
    image: "https://loremflickr.com/800/1000/woolcoat,fashion?lock=1"
  },
  {
    id: "cs-002",
    name: "Silk Column Dress",
    desc: "Fluid bias-cut slip dress in mulberry silk",
    category: "Dresses",
    price: 245,
    oldPrice: null,
    tag: "New",
    dateAdded: 1,
    sales: 410,
    sizes: ["S", "M", "L"],
    colors: [{ name: "Ivory", hex: "#f2ede1" }, { name: "Espresso", hex: "#3e2f27" }],
    image: "https://loremflickr.com/800/1000/silkdress,fashion?lock=2"
  },
  {
    id: "cs-003",
    name: "Relaxed Linen Shirt",
    desc: "Breathable linen shirt with mother-of-pearl buttons",
    category: "Shirts",
    price: 118,
    oldPrice: null,
    tag: "New",
    dateAdded: 2,
    sales: 640,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "White", hex: "#faf8f3" }, { name: "Sand", hex: "#d8c9a8" }],
    image: "https://loremflickr.com/800/1000/linenshirt,fashion?lock=3"
  },
  {
    id: "cs-004",
    name: "Straight Leg Trouser",
    desc: "Wide-waist tailored trouser in Italian wool blend",
    category: "Trousers",
    price: 168,
    oldPrice: 195,
    tag: "Sale",
    dateAdded: 9,
    sales: 720,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Charcoal", hex: "#3a3934" }, { name: "Taupe", hex: "#8b8377" }],
    image: "https://loremflickr.com/800/1000/trousers,fashion?lock=4"
  },
  {
    id: "cs-005",
    name: "Cashmere Crewneck",
    desc: "Lightweight cashmere knit with ribbed trims",
    category: "Knitwear",
    price: 210,
    oldPrice: null,
    tag: "Bestseller",
    dateAdded: 12,
    sales: 1120,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Oat", hex: "#e4dac8" }, { name: "Ink", hex: "#1c1a17" }, { name: "Clay", hex: "#a9855f" }],
    image: "https://loremflickr.com/800/1000/cashmeresweater,fashion?lock=5"
  },
  {
    id: "cs-006",
    name: "Structured Blazer",
    desc: "Single-breasted blazer with soft padded shoulder",
    category: "Outerwear",
    price: 289,
    oldPrice: null,
    tag: "New",
    dateAdded: 3,
    sales: 355,
    sizes: ["S", "M", "L"],
    colors: [{ name: "Ink", hex: "#1c1a17" }, { name: "Pinstripe", hex: "#5a5850" }],
    image: "https://loremflickr.com/800/1000/blazer,fashion?lock=6"
  },
  {
    id: "cs-007",
    name: "Pleated Midi Skirt",
    desc: "Fluid pleated skirt in recycled satin",
    category: "Dresses",
    price: 142,
    oldPrice: 165,
    tag: "Sale",
    dateAdded: 14,
    sales: 290,
    sizes: ["S", "M", "L"],
    colors: [{ name: "Ivory", hex: "#f2ede1" }, { name: "Espresso", hex: "#3e2f27" }],
    image: "https://loremflickr.com/800/1000/pleatedskirt,fashion?lock=7"
  },
  {
    id: "cs-008",
    name: "Essential Poplin Shirt",
    desc: "Crisp cotton poplin with a tailored fit",
    category: "Shirts",
    price: 96,
    oldPrice: null,
    tag: "Bestseller",
    dateAdded: 20,
    sales: 860,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "White", hex: "#faf8f3" }, { name: "Sky", hex: "#aebfc9" }],
    image: "https://loremflickr.com/800/1000/whiteshirt,fashion?lock=8"
  },
  {
    id: "cs-009",
    name: "Wide Leg Denim",
    desc: "Rigid organic denim with a clean, wide leg",
    category: "Trousers",
    price: 156,
    oldPrice: null,
    tag: "New",
    dateAdded: 4,
    sales: 505,
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Indigo", hex: "#2e3a52" }, { name: "Ecru", hex: "#dcd3bd" }],
    image: "https://loremflickr.com/800/1000/widelegdenim,fashion?lock=9"
  }
];

function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}
