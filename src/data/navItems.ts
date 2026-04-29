export type NavItem = {
  label: string;
  href: string;
  active?: boolean;
};

export const navItems: NavItem[] = [
  { label: "Početna", href: "/", active: true },
  { label: "Kolekcija", href: "#kolekcija" },
  { label: "Muškarci", href: "#muskarci" },
  { label: "Žene", href: "#zene" },
  { label: "Novo", href: "#novo" },
  { label: "O nama", href: "#o-nama" },
];
