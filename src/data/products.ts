export type ProductType =
  | "hoodie"
  | "t-shirt"
  | "tracksuit"
  | "perfume"
  | "watch"
  | "bag"
  | "pants";

export type Product = {
  id: string;
  brand: "MONTEZ";
  name: string;
  price: string;
  badge: string;
  type: ProductType;
  imageSrc?: string;
};

export const featuredProducts: Product[] = [
  {
    id: "featured-hoodie-black",
    brand: "MONTEZ",
    name: "Tech Fleece Triple Black Duks",
    price: "9.990 RSD",
    badge: "NOVO",
    type: "hoodie",
    imageSrc: "/images/products/hoodie.avif",
  },
  {
    id: "featured-majica-urban-v2",
    brand: "MONTEZ",
    name: "Ralph Lauren Cream Majica",
    price: "4.490 RSD",
    badge: "NOVO",
    type: "t-shirt",
    imageSrc: "/images/products/t-shirt.avif",
  },
  {
    id: "featured-trenerka-set-pro",
    brand: "MONTEZ",
    name: "Adidas Firebird Classic Trenerka",
    price: "13.990 RSD",
    badge: "NOVO",
    type: "tracksuit",
    imageSrc: "/images/products/joggers.avif",
  },
  {
    id: "featured-noir-elite-parfum",
    brand: "MONTEZ",
    name: "Carolina Herrera Bad Boy Parfem",
    price: "8.490 RSD",
    badge: "NOVO",
    type: "perfume",
    imageSrc: "/images/products/perfume.avif",
  },
  {
    id: "featured-vx-01-black-edition",
    brand: "MONTEZ",
    name: "G-Shock Triple Black Sat",
    price: "15.990 RSD",
    badge: "NOVO",
    type: "watch",
    imageSrc: "/images/products/watch.avif",
  },
  {
    id: "featured-urban-crossbody",
    brand: "MONTEZ",
    name: "Lacoste Torbica",
    price: "6.490 RSD",
    badge: "NOVO",
    type: "bag",
    imageSrc: "/images/products/bag.avif",
  },
];

export const bestsellerProducts: Product[] = [
  {
    id: "bestseller-hoodie-elite",
    brand: "MONTEZ",
    name: "Tech Fleece Triple Black Duks",
    price: "9.990 RSD",
    badge: "BESTSELLER",
    type: "hoodie",
    imageSrc: "/images/products/hoodie.avif",
  },
  {
    id: "bestseller-majica-urban-v2",
    brand: "MONTEZ",
    name: "Ralph Lauren Cream Majica",
    price: "4.490 RSD",
    badge: "BESTSELLER",
    type: "t-shirt",
    imageSrc: "/images/products/t-shirt.avif",
  },
  {
    id: "bestseller-cargo-pulse-pro",
    brand: "MONTEZ",
    name: "Adidas Firebird Classic Trenerka",
    price: "6.490 RSD",
    badge: "BESTSELLER",
    type: "pants",
    imageSrc: "/images/products/joggers.avif",
  },
  {
    id: "bestseller-noir-elite-parfum",
    brand: "MONTEZ",
    name: "Carolina Herrera Bad Boy Parfem",
    price: "8.490 RSD",
    badge: "BESTSELLER",
    type: "perfume",
    imageSrc: "/images/products/perfume.avif",
  },
  {
    id: "bestseller-vx-67-black-edition",
    brand: "MONTEZ",
    name: "G-Shock Triple Black Sat",
    price: "15.990 RSD",
    badge: "BESTSELLER",
    type: "watch",
    imageSrc: "/images/products/watch.avif",
  },
  {
    id: "bestseller-urban-crossbody",
    brand: "MONTEZ",
    name: "Lacoste Torbica",
    price: "6.490 RSD",
    badge: "BESTSELLER",
    type: "bag",
    imageSrc: "/images/products/bag.avif",
  },
];
