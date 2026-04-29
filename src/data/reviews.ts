export type Review = {
  id: string;
  stars: number;
  text: string;
  name: string;
  badge: string;
};

export const reviews: Review[] = [
  {
    id: "marko-p",
    stars: 5,
    text: "\"Kvalitet je na vrhunskom nivou. Materijal, kroj, pakovanje - sve savršeno. Definitivno moj omiljeni brend.\"",
    name: "Marko P.",
    badge: "Verifikovani kupac",
  },
  {
    id: "luka-s",
    stars: 5,
    text: "\"Nisam očekivao ovakav premium feel. Parfem Noir Elite je nestvaran! Vraćam se po još.\"",
    name: "Luka S.",
    badge: "Verifikovani kupac",
  },
  {
    id: "stefan-m",
    stars: 5,
    text: "\"Torba Urban Pro je brutalna! Udobnost na max, a izgleda moćno. Samo tako nastavite!\"",
    name: "Stefan M.",
    badge: "Verifikovani kupac",
  },
];
