import bed1 from "../../assets/bed.jpg";
import bed2 from "../../assets/bed1.jpg";
import bed3 from "../../assets/bed2.jpg";
import bed4 from "../../assets/bed3.jpg";

import chair1 from "../../assets/chair1.jpg";
import chair2 from "../../assets/chair2.jpg";
import chair3 from "../../assets/chair3.jpg";

import sofa1 from "../../assets/sofa1.jpg";
import sofa2 from "../../assets/sofa2.jpg";
import sofa3 from "../../assets/sofa3.jpg";

import table1 from "../../assets/table1.jpg";
import table2 from "../../assets/table2.jpg";
import table3 from "../../assets/table3.jpg";

import cupboard1 from "../../assets/cupboard1.jpg";
import cupboard2 from "../../assets/cupboard2.jpg";

const products = [

  // BEDS
  {
    id: 1,
    name: "Luxury Bed",
    category: "bed",
    price: 450,
    oldPrice: 600,
    rating: 4.9,
    img: bed1,
    type: "latest",
  },

  {
    id: 2,
    name: "Modern Bed",
    category: "bed",
    price: 520,
    oldPrice: 700,
    rating: 4.8,
    img: bed2,
    type: "featured",
  },

  {
    id: 3,
    name: "Wooden Bed",
    category: "bed",
    price: 390,
    oldPrice: 500,
    rating: 4.7,
    img: bed3,
    type: "best",
  },
  {
    id: 4,
    name: "Wooden Bed",
    category: "bed",
    price: 380,
    oldPrice: 400,
    rating: 4.7,
    img: bed4,
    type: "best",
  },

  // CHAIRS
  {
    id: 4,
    name: "Office Chair",
    category: "chair",
    price: 120,
    oldPrice: 180,
    rating: 4.6,
    img: chair1,
    type: "latest",
  },

  {
    id: 5,
    name: "Luxury Chair",
    category: "chair",
    price: 160,
    oldPrice: 220,
    rating: 4.9,
    img: chair2,
    type: "featured",
  },

  {
    id: 6,
    name: "Comfort Chair",
    category: "chair",
    price: 140,
    oldPrice: 190,
    rating: 4.8,
    img: chair3,
    type: "best",
  },

  // SOFAS
  {
    id: 7,
    name: "Modern Sofa",
    category: "sofa",
    price: 800,
    oldPrice: 950,
    rating: 5.0,
    img: sofa1,
    type: "featured",
  },

  {
    id: 8,
    name: "Luxury Sofa",
    category: "sofa",
    price: 920,
    oldPrice: 1100,
    rating: 4.9,
    img: sofa2,
    type: "latest",
  },

  {
    id: 9,
    name: "Minimal Sofa",
    category: "sofa",
    price: 750,
    oldPrice: 920,
    rating: 4.7,
    img: sofa3,
    type: "best",
  },

  // TABLES
  {
    id: 10,
    name: "Wood Table",
    category: "table",
    price: 250,
    oldPrice: 320,
    rating: 4.8,
    img: table1,
    type: "latest",
  },

  {
    id: 11,
    name: "Dining Table",
    category: "table",
    price: 420,
    oldPrice: 500,
    rating: 4.9,
    img: table2,
    type: "featured",
  },

  {
    id: 12,
    name: "Modern Table",
    category: "table",
    price: 340,
    oldPrice: 430,
    rating: 4.7,
    img: table3,
    type: "best",
  },

  // CUPBOARDS
  {
    id: 13,
    name: "Wood Cupboard",
    category: "cupboard",
    price: 600,
    oldPrice: 750,
    rating: 4.9,
    img: cupboard1,
    type: "latest",
  },

  {
    id: 14,
    name: "Modern Cupboard",
    category: "cupboard",
    price: 720,
    oldPrice: 860,
    rating: 4.8,
    img: cupboard2,
    type: "featured",
  },

];

export default products;