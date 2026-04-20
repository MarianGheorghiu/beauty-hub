export const mockProducts = [
  {
    id: "1",
    name: "Double Wear Stay-in-Place",
    brand: "Estée Lauder",
    category: "Make-up",
    image:
      "https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=500&auto=format&fit=crop",
    description: "Fond de ten rezistent cu acoperire medie spre mare.",
    affiliateLinks: [
      { store: "Notino", price: 215, url: "#" },
      { store: "Sephora", price: 240, url: "#" },
      { store: "eMAG", price: 205, url: "#" },
    ],
  },
  {
    id: "2",
    name: "Baccarat Rouge 540",
    brand: "Maison Francis Kurkdjian",
    category: "Parfumuri",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=500&auto=format&fit=crop",
    description: "Apă de parfum oriental-florală, unisex.",
    affiliateLinks: [
      { store: "Notino", price: 1350, url: "#" },
      { store: "Sephora", price: 1400, url: "#" },
    ],
  },
];

// O funcție mică pentru a găsi cel mai mic preț direct din array
export const getLowestPrice = (links: { price: number }[]) => {
  return Math.min(...links.map((link) => link.price));
};
