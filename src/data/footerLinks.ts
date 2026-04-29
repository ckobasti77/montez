export type FooterLinkGroup = {
  title: string;
  links: string[];
};

export const footerLinkGroups: FooterLinkGroup[] = [
  {
    title: "SHOP",
    links: ["Svi proizvodi", "Novo", "Bestselleri", "Streetwear", "Aksesoari"],
  },
  {
    title: "PODRŠKA",
    links: [
      "Pomoć & FAQ",
      "Dostava i povraćaj",
      "Vodič za veličine",
      "Praćenje porudžbine",
      "Kontakt",
    ],
  },
  {
    title: "KOMPANIJA",
    links: [
      "O nama",
      "Naša priča",
      "Materijali & kvalitet",
      "Karijera",
      "Saradnja",
    ],
  },
];

export const socialLinks = ["Instagram", "TikTok", "YouTube", "Facebook"];
