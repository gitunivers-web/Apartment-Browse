export interface Apartment {
  id: string;
  title: string;
  location: { city: string; neighborhood: string };
  price: number;
  monthlyPrice?: number;
  rating: number;
  reviewCount: number;
  surface: number;
  bedrooms: number;
  bathrooms: number;
  guests: number;
  type: string;
  amenities: string[];
  description: string;
  images: string[];
  rentalMode: "court" | "long" | "both";
  furnished?: boolean;
  chargesIncluses?: boolean;
  minDuration?: string;
  caution?: string;
  host: { name: string; avatar: string; joined: string; superhost: boolean };
}

export const AMENITIES_LIST = ["WiFi", "Parking", "Piscine", "Balcon", "Climatisation", "Cuisine équipée", "Lave-linge", "Espace de travail", "Télévision"];
export const APARTMENT_TYPES = ["Studio", "T2", "T3", "T4", "Maison", "Villa"];
export const CITIES = ["Paris", "Lyon", "Marseille", "Bordeaux", "Nice", "Cannes"];

export const apartments: Apartment[] = [
  {
    id: "apt-1",
    title: "Loft Haussmannien avec vue sur Tour Eiffel",
    location: { city: "Paris", neighborhood: "7ème arrondissement" },
    price: 350, monthlyPrice: 2800,
    rating: 4.95, reviewCount: 124,
    surface: 85, bedrooms: 2, bathrooms: 1, guests: 4, type: "T3",
    amenities: ["WiFi", "Climatisation", "Cuisine équipée", "Espace de travail", "Télévision"],
    description: "Profitez de l'élégance parisienne dans ce magnifique loft rénové. Moulures, parquet d'origine et cheminée se marient parfaitement avec une décoration contemporaine haut de gamme. La vue dégagée sur la Tour Eiffel depuis le balcon filant vous laissera un souvenir impérissable.",
    rentalMode: "both", furnished: true, chargesIncluses: false, minDuration: "1 mois", caution: "2 mois",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1de2d9d00c?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Sophie", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop", joined: "Membre depuis 2018", superhost: true }
  },
  {
    id: "apt-2",
    title: "Appartement d'Architecte au cœur du Marais",
    location: { city: "Paris", neighborhood: "Le Marais" },
    price: 280, monthlyPrice: 2200,
    rating: 4.88, reviewCount: 89,
    surface: 65, bedrooms: 1, bathrooms: 1, guests: 2, type: "T2",
    amenities: ["WiFi", "Cuisine équipée", "Lave-linge", "Télévision"],
    description: "Niché dans une cour pavée calme du quartier historique du Marais, cet appartement repensé par un architecte de renom offre un cocon de sérénité. Matériaux nobles et design épuré.",
    rentalMode: "both", furnished: true, chargesIncluses: true, minDuration: "3 mois", caution: "1 mois",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Thomas", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop", joined: "Membre depuis 2020", superhost: false }
  },
  {
    id: "apt-3",
    title: "Villa Contemporaine avec Piscine à Débordement",
    location: { city: "Cannes", neighborhood: "La Californie" },
    price: 950,
    rating: 5.0, reviewCount: 34,
    surface: 220, bedrooms: 4, bathrooms: 3, guests: 8, type: "Villa",
    amenities: ["WiFi", "Parking", "Piscine", "Climatisation", "Cuisine équipée", "Espace de travail"],
    description: "Somptueuse villa contemporaine offrant une vue panoramique sur la baie de Cannes. Piscine à débordement, vastes terrasses ensoleillées, et décoration luxueuse pour des vacances inoubliables sur la Côte d'Azur.",
    rentalMode: "court",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Éléonore", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop", joined: "Membre depuis 2015", superhost: true }
  },
  {
    id: "apt-4",
    title: "Studio Design Lumineux avec Balcon",
    location: { city: "Lyon", neighborhood: "Presqu'île" },
    price: 120, monthlyPrice: 800,
    rating: 4.75, reviewCount: 210,
    surface: 35, bedrooms: 0, bathrooms: 1, guests: 2, type: "Studio",
    amenities: ["WiFi", "Balcon", "Cuisine équipée", "Télévision"],
    description: "Studio refait à neuf en plein cœur de la Presqu'île lyonnaise. Lumineux, optimisé et décoré avec goût. Le petit balcon est parfait pour savourer votre café matinal.",
    rentalMode: "both", furnished: true, chargesIncluses: true, minDuration: "1 mois", caution: "1 mois",
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1526308182693-42d8e51cc04d?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Antoine", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop", joined: "Membre depuis 2021", superhost: false }
  },
  {
    id: "apt-5",
    title: "Appartement Terrasse Vue Mer",
    location: { city: "Marseille", neighborhood: "Vieux-Port" },
    price: 180, monthlyPrice: 1400,
    rating: 4.82, reviewCount: 156,
    surface: 55, bedrooms: 1, bathrooms: 1, guests: 3, type: "T2",
    amenities: ["WiFi", "Balcon", "Climatisation", "Cuisine équipée"],
    description: "Vivez au rythme de Marseille dans ce superbe T2 surplombant le Vieux-Port. La grande terrasse aménagée vous offre des couchers de soleil époustouflants sur la Méditerranée.",
    rentalMode: "both", furnished: true, chargesIncluses: false, minDuration: "3 mois", caution: "2 mois",
    images: [
      "https://images.unsplash.com/photo-1499955085172-a104c9463ece?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1615874694520-474822394e73?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Marie", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop", joined: "Membre depuis 2019", superhost: true }
  },
  {
    id: "apt-6",
    title: "Maison de Charme avec Jardin Privé",
    location: { city: "Bordeaux", neighborhood: "Chartrons" },
    price: 240, monthlyPrice: 2000,
    rating: 4.91, reviewCount: 78,
    surface: 110, bedrooms: 3, bathrooms: 2, guests: 6, type: "Maison",
    amenities: ["WiFi", "Parking", "Cuisine équipée", "Lave-linge", "Espace de travail"],
    description: "Une oasis de verdure en plein quartier des Chartrons. Cette maison bourgeoise rénovée dispose d'un magnifique jardin arboré, parfait pour des repas en famille sous les glycines.",
    rentalMode: "both", furnished: false, chargesIncluses: false, minDuration: "12 mois", caution: "2 mois",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Lucas", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop", joined: "Membre depuis 2022", superhost: false }
  },
  {
    id: "apt-7",
    title: "Penthouse avec Rooftop Panoramique",
    location: { city: "Nice", neighborhood: "Promenade des Anglais" },
    price: 520, monthlyPrice: 4200,
    rating: 4.97, reviewCount: 63,
    surface: 140, bedrooms: 3, bathrooms: 2, guests: 6, type: "T4",
    amenities: ["WiFi", "Parking", "Piscine", "Balcon", "Climatisation", "Cuisine équipée", "Télévision"],
    description: "Perché au dernier étage d'un immeuble Art Déco emblématique, ce penthouse offre une vue imprenable à 360° sur la Méditerranée et la Côte d'Azur. Terrasse de 60m², cuisine ouverte d'exception.",
    rentalMode: "both", furnished: true, chargesIncluses: false, minDuration: "3 mois", caution: "2 mois",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1502672260266-1c1de2d9d00c?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Isabelle", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop", joined: "Membre depuis 2017", superhost: true }
  },
  {
    id: "apt-8",
    title: "Chalet Montagne & Spa Privatif",
    location: { city: "Chamonix", neighborhood: "Les Praz" },
    price: 680,
    rating: 4.93, reviewCount: 47,
    surface: 160, bedrooms: 4, bathrooms: 3, guests: 8, type: "Maison",
    amenities: ["WiFi", "Parking", "Climatisation", "Cuisine équipée", "Lave-linge", "Espace de travail"],
    description: "Chalet d'exception face au Mont-Blanc. Bois, pierre et matériaux naturels créent une atmosphère chaleureuse unique. Espace spa avec jacuzzi, sauna et douche à l'italienne.",
    rentalMode: "court",
    images: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Philippe", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop", joined: "Membre depuis 2016", superhost: true }
  },
  {
    id: "apt-9",
    title: "Loft Industriel avec Terrasse Privée",
    location: { city: "Lyon", neighborhood: "Confluence" },
    price: 195, monthlyPrice: 1600,
    rating: 4.78, reviewCount: 132,
    surface: 75, bedrooms: 1, bathrooms: 1, guests: 3, type: "T2",
    amenities: ["WiFi", "Balcon", "Cuisine équipée", "Espace de travail", "Lave-linge"],
    description: "Ancien entrepôt transformé en loft tendance dans le nouveau quartier de la Confluence. Hauteur sous plafond de 4m, verrières d'atelier, béton ciré et bois brut. Terrasse de 20m² au calme.",
    rentalMode: "long", furnished: true, chargesIncluses: true, minDuration: "6 mois", caution: "1 mois",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1499955085172-a104c9463ece?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1615874694520-474822394e73?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1526308182693-42d8e51cc04d?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Camille", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop", joined: "Membre depuis 2020", superhost: false }
  },
  {
    id: "apt-10",
    title: "Bastide Provençale avec Vignes",
    location: { city: "Aix-en-Provence", neighborhood: "Puyricard" },
    price: 410, monthlyPrice: 3200,
    rating: 4.89, reviewCount: 55,
    surface: 180, bedrooms: 4, bathrooms: 3, guests: 8, type: "Maison",
    amenities: ["WiFi", "Parking", "Piscine", "Balcon", "Cuisine équipée", "Lave-linge"],
    description: "Authentique bastide du XVIIIe siècle nichée dans les vignes, à deux pas du Luberon. Pierre apparente, tomettes en terre cuite et mobilier chiné créent une atmosphère provençale enchanteresse.",
    rentalMode: "long", furnished: false, chargesIncluses: false, minDuration: "12 mois", caution: "3 mois",
    images: [
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1200&h=800&fit=crop&auto=format",
    ],
    host: { name: "Christophe", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop", joined: "Membre depuis 2014", superhost: true }
  },
];

export const allApartments: Apartment[] = apartments;
