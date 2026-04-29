export type PromoCard = {
  eyebrow: string;
  title: string;
  action: string;
  href: string;
  gradient: string;
  accent: string;
  imagePosition: string;
  imageSrc?: string;
};

export const promoCards: PromoCard[] = [
  {
    eyebrow: "Nova kolekcija",
    title: "Spring / Summer 2026",
    action: "Istraži",
    href: "#nova-kolekcija",
    gradient:
      "from-[#1a1830] via-[#2a2444] to-[#101018] hover:from-[#221c3d] hover:to-[#121827]",
    accent: "bg-[#8B5CF6]",
    imagePosition: "object-[42%_55%]",
    imageSrc: "/images/prolece-leto-kolekcija.avif",
  },
  {
    eyebrow: "Bestsellers",
    title: "Najprodavaniji komadi",
    action: "Pogledaj",
    href: "#bestsellers",
    gradient:
      "from-[#10131d] via-[#242735] to-[#0b0d12] hover:from-[#171b29] hover:to-[#111525]",
    accent: "bg-[#3B82F6]",
    imagePosition: "object-[55%_48%]",
    imageSrc: "/images/najprodavaniji-komadi.avif",
  },
  {
    eyebrow: "Premium drop",
    title: "Limited Edition Drop #7",
    action: "Saznaj više",
    href: "#premium-drop",
    gradient:
      "from-[#23162d] via-[#17142a] to-[#080910] hover:from-[#2d1b3a] hover:to-[#11121c]",
    accent: "bg-[#D946EF]",
    imagePosition: "object-[82%_50%]",
    imageSrc: "/images/limited-edition-drop-7.avif",
  },
];
