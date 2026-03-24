export interface Apartment {
  id: string;
  title: string;
  location: {
    city: string;
    neighborhood: string;
  };
  price: number;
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
  host: {
    name: string;
    avatar: string;
    joined: string;
    superhost: boolean;
  };
}

export const AMENITIES_LIST = ["WiFi", "Parking", "Piscine", "Balcon", "Climatisation", "Cuisine équipée", "Lave-linge", "Espace de travail", "Télévision"];
export const APARTMENT_TYPES = ["Studio", "T2", "T3", "T4", "Maison", "Villa"];
export const CITIES = ["Paris", "Lyon", "Marseille", "Bordeaux", "Nice", "Cannes"];

export const apartments: Apartment[] = [
  {
    id: "apt-1",
    title: "Loft Haussmannien avec vue sur Tour Eiffel",
    location: { city: "Paris", neighborhood: "7ème arrondissement" },
    price: 350,
    rating: 4.95,
    reviewCount: 124,
    surface: 85,
    bedrooms: 2,
    bathrooms: 1,
    guests: 4,
    type: "T3",
    amenities: ["WiFi", "Climatisation", "Cuisine équipée", "Espace de travail", "Télévision"],
    description: "Profitez de l'élégance parisienne dans ce magnifique loft rénové. Moulures, parquet d'origine et cheminée se marient parfaitement avec une décoration contemporaine haut de gamme. La vue dégagée sur la Tour Eiffel depuis le balcon filant vous laissera un souvenir impérissable.",
    images: [
      "https://images.unsplash.com/photo-1502672260266-1c1de2d9d00c?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&h=600&fit=crop"
    ],
    host: {
      name: "Sophie",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      joined: "Membre depuis 2018",
      superhost: true
    }
  },
  {
    id: "apt-2",
    title: "Appartement d'Architecte au cœur du Marais",
    location: { city: "Paris", neighborhood: "Le Marais" },
    price: 280,
    rating: 4.88,
    reviewCount: 89,
    surface: 65,
    bedrooms: 1,
    bathrooms: 1,
    guests: 2,
    type: "T2",
    amenities: ["WiFi", "Cuisine équipée", "Lave-linge", "Télévision"],
    description: "Niché dans une cour pavée calme du quartier historique du Marais, cet appartement repensé par un architecte de renom offre un cocon de sérénité. Matériaux nobles et design épuré.",
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1de2d9d00c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&h=600&fit=crop"
    ],
    host: {
      name: "Thomas",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      joined: "Membre depuis 2020",
      superhost: false
    }
  },
  {
    id: "apt-3",
    title: "Villa Contemporaine avec Piscine à Débordement",
    location: { city: "Cannes", neighborhood: "La Californie" },
    price: 950,
    rating: 5.0,
    reviewCount: 34,
    surface: 220,
    bedrooms: 4,
    bathrooms: 3,
    guests: 8,
    type: "Villa",
    amenities: ["WiFi", "Parking", "Piscine", "Climatisation", "Cuisine équipée", "Espace de travail"],
    description: "Somptueuse villa contemporaine offrant une vue panoramique sur la baie de Cannes. Piscine à débordement, vastes terrasses ensoleillées, et décoration luxueuse pour des vacances inoubliables sur la Côte d'Azur.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop"
    ],
    host: {
      name: "Éléonore",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop",
      joined: "Membre depuis 2015",
      superhost: true
    }
  },
  {
    id: "apt-4",
    title: "Studio Design Lumineux avec Balcon",
    location: { city: "Lyon", neighborhood: "Presqu'île" },
    price: 120,
    rating: 4.75,
    reviewCount: 210,
    surface: 35,
    bedrooms: 0,
    bathrooms: 1,
    guests: 2,
    type: "Studio",
    amenities: ["WiFi", "Balcon", "Cuisine équipée", "Télévision"],
    description: "Studio refait à neuf en plein cœur de la Presqu'île lyonnaise. Lumineux, optimisé et décoré avec goût. Le petit balcon est parfait pour savourer votre café matinal.",
    images: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=600&fit=crop"
    ],
    host: {
      name: "Antoine",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      joined: "Membre depuis 2021",
      superhost: false
    }
  },
  {
    id: "apt-5",
    title: "Appartement Terrasse Vue Mer",
    location: { city: "Marseille", neighborhood: "Vieux-Port" },
    price: 180,
    rating: 4.82,
    reviewCount: 156,
    surface: 55,
    bedrooms: 1,
    bathrooms: 1,
    guests: 3,
    type: "T2",
    amenities: ["WiFi", "Balcon", "Climatisation", "Cuisine équipée"],
    description: "Vivez au rythme de Marseille dans ce superbe T2 surplombant le Vieux-Port. La grande terrasse aménagée vous offre des couchers de soleil époustouflants.",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1499955085172-a104c9463ece?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&h=600&fit=crop"
    ],
    host: {
      name: "Marie",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
      joined: "Membre depuis 2019",
      superhost: true
    }
  },
  {
    id: "apt-6",
    title: "Maison de Charme avec Jardin Privé",
    location: { city: "Bordeaux", neighborhood: "Chartrons" },
    price: 240,
    rating: 4.91,
    reviewCount: 78,
    surface: 110,
    bedrooms: 3,
    bathrooms: 2,
    guests: 6,
    type: "Maison",
    amenities: ["WiFi", "Parking", "Cuisine équipée", "Lave-linge", "Espace de travail"],
    description: "Une oasis de verdure en plein quartier des Chartrons. Cette maison bourgeoise rénovée dispose d'un magnifique jardin arboré, parfait pour des repas en famille.",
    images: [
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200&h=800&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1de2d9d00c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop"
    ],
    host: {
      name: "Lucas",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
      joined: "Membre depuis 2022",
      superhost: false
    }
  }
];

// Add more mock variations based on the first 6
export const allApartments: Apartment[] = [
  ...apartments,
  ...apartments.map(apt => ({
    ...apt,
    id: apt.id + "-copy",
    title: apt.title + " (Premium)",
    price: Math.floor(apt.price * 1.2),
    rating: Number((Math.random() * (5 - 4.5) + 4.5).toFixed(2)),
  }))
];
