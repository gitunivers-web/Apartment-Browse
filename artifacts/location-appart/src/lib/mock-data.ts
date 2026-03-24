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

export const AMENITIES_LIST = [
  "WiFi", "Parking", "Piscine", "Balcon", "Climatisation",
  "Cuisine équipée", "Lave-linge", "Espace de travail", "Télévision",
];
export const APARTMENT_TYPES = ["Studio", "T2", "T3", "T4", "Maison", "Villa", "Loft"];
export const CITIES = ["Paris", "Lyon", "Marseille", "Bordeaux", "Nice", "Cannes", "Toulouse", "Strasbourg", "Nantes", "Montpellier", "Annecy", "Biarritz", "Aix-en-Provence", "Rennes", "Lille"];

// ─── Photo pools ───────────────────────────────────────────────────────────────

const INTERIOR_PHOTOS = [
  "photo-1502672260266-1c1de2d9d00c",
  "photo-1522708323590-d24dbb6b0267",
  "photo-1560448204-603b3fc33ddc",
  "photo-1484154218962-a197022b5858",
  "photo-1583847268964-b28dc8f51f92",
  "photo-1613977257363-707ba9348227",
  "photo-1512918728675-ed5a9ecdebfd",
  "photo-1493809842364-78817add7ffb",
  "photo-1618221195710-dd6b41faaea6",
  "photo-1574362848149-11496d93a7c7",
  "photo-1598928506311-c55ded91a20c",
  "photo-1615874959474-d609969a20ed",
  "photo-1570129477492-45c003edd2be",
  "photo-1556909114-f6e7ad7d3136",
  "photo-1631679706909-1844bbd07221",
  "photo-1536376072261-38c75010e6c9",
  "photo-1524758631624-e2822e304c36",
  "photo-1513694203232-719a280e022f",
  "photo-1494438639946-1ebd1d20bf85",
  "photo-1540518614846-7eded433c457",
  "photo-1526308182693-42d8e51cc04d",
  "photo-1560185127-6ed189bf02f4",
  "photo-1481277542470-605612bd2d61",
  "photo-1505691938895-1758d7feb511",
  "photo-1616594039964-ae9021a400a0",
  "photo-1615874694520-474822394e73",
  "photo-1613977257592-4871e5fcd7c4",
  "photo-1558618666-fcd25c85cd64",
  "photo-1600607687939-ce8a6c25118c",
  "photo-1560185007-cde436f6a4d0",
  "photo-1600607687644-c7171b42498b",
  "photo-1600566753376-12c8982960b3",
];

const EXTERIOR_PHOTOS = [
  "photo-1600596542815-ffad4c1539a9",
  "photo-1512917774080-9991f1c4c750",
  "photo-1600585154340-be6161a56a0c",
  "photo-1600566753190-17f0baa2a6c3",
  "photo-1580587771525-78b9dba3b914",
  "photo-1510798831971-661eb04b3739",
  "photo-1542314831-068cd1dbfeeb",
  "photo-1518780664697-55e3ad937233",
  "photo-1600047509807-ba8f99d2cdde",
  "photo-1499955085172-a104c9463ece",
  "photo-1600047509358-9dc75507daeb",
  "photo-1558618666-fcd25c85cd64",
];

function photoUrl(id: string): string {
  return `https://images.unsplash.com/${id}?w=1200&h=800&fit=crop&auto=format`;
}

function pickImages(seed: number): string[] {
  const count = 6;
  const images: string[] = [];
  // 1 exterior
  images.push(photoUrl(EXTERIOR_PHOTOS[seed % EXTERIOR_PHOTOS.length]));
  // 5 interiors
  for (let i = 0; i < count; i++) {
    images.push(photoUrl(INTERIOR_PHOTOS[(seed + i + 3) % INTERIOR_PHOTOS.length]));
  }
  return images;
}

// ─── Data pools ────────────────────────────────────────────────────────────────

const CITY_DATA: {
  city: string;
  neighborhoods: string[];
  priceBase: number;
  monthlyBase: number;
}[] = [
  {
    city: "Paris",
    neighborhoods: [
      "1er arrondissement", "2ème arrondissement", "3ème arrondissement",
      "4ème arrondissement", "5ème arrondissement", "6ème arrondissement",
      "7ème arrondissement", "8ème arrondissement", "9ème arrondissement",
      "10ème arrondissement", "11ème arrondissement", "12ème arrondissement",
      "14ème arrondissement", "15ème arrondissement", "16ème arrondissement",
      "17ème arrondissement", "18ème arrondissement", "Le Marais",
      "Montmartre", "Bastille", "Oberkampf", "Pigalle",
    ],
    priceBase: 180, monthlyBase: 1400,
  },
  {
    city: "Lyon",
    neighborhoods: ["Presqu'île", "Vieux-Lyon", "Croix-Rousse", "Confluence", "Part-Dieu", "Monplaisir", "Guillotière"],
    priceBase: 100, monthlyBase: 800,
  },
  {
    city: "Marseille",
    neighborhoods: ["Vieux-Port", "Endoume", "La Joliette", "Le Panier", "Mazargues", "Cours Julien"],
    priceBase: 90, monthlyBase: 700,
  },
  {
    city: "Bordeaux",
    neighborhoods: ["Chartrons", "Saint-Michel", "Bastide", "Caudéran", "Mériadeck", "Victoire", "Capucins"],
    priceBase: 110, monthlyBase: 850,
  },
  {
    city: "Nice",
    neighborhoods: ["Vieux-Nice", "Cimiez", "Promenade des Anglais", "Carré d'Or", "Libération", "Riquier"],
    priceBase: 130, monthlyBase: 1100,
  },
  {
    city: "Cannes",
    neighborhoods: ["La Croisette", "La Californie", "Le Cannet", "Palm Beach"],
    priceBase: 200, monthlyBase: 1600,
  },
  {
    city: "Toulouse",
    neighborhoods: ["Capitole", "Carmes", "Saint-Cyprien", "Les Minimes", "Compans-Caffarelli"],
    priceBase: 85, monthlyBase: 700,
  },
  {
    city: "Strasbourg",
    neighborhoods: ["Centre-Ville", "Krutenau", "Petite France", "Neudorf", "Orangerie"],
    priceBase: 95, monthlyBase: 780,
  },
  {
    city: "Nantes",
    neighborhoods: ["Île de Nantes", "Bouffay", "Graslin", "Breil", "Doulon"],
    priceBase: 90, monthlyBase: 720,
  },
  {
    city: "Montpellier",
    neighborhoods: ["Écusson", "Antigone", "Boutonnet", "Port Marianne", "Les Arceaux"],
    priceBase: 85, monthlyBase: 680,
  },
  {
    city: "Annecy",
    neighborhoods: ["Vieille Ville", "Cran-Gevrier", "Novel", "Bord du lac"],
    priceBase: 140, monthlyBase: 1100,
  },
  {
    city: "Biarritz",
    neighborhoods: ["Grande Plage", "Milady", "Côte des Basques", "Miramar"],
    priceBase: 160, monthlyBase: 1300,
  },
  {
    city: "Aix-en-Provence",
    neighborhoods: ["Cours Mirabeau", "Mazarin", "Puyricard", "Val Saint-André"],
    priceBase: 120, monthlyBase: 950,
  },
  {
    city: "Rennes",
    neighborhoods: ["Centre-Ville", "République", "Thabor", "Villejean"],
    priceBase: 80, monthlyBase: 640,
  },
  {
    city: "Lille",
    neighborhoods: ["Vieux-Lille", "Wazemmes", "Moulins", "Fives"],
    priceBase: 75, monthlyBase: 620,
  },
];

const TYPE_DATA: {
  type: string;
  surfaceRange: [number, number];
  bedroomRange: [number, number];
  guestRange: [number, number];
  priceMultiplier: number;
}[] = [
  { type: "Studio",  surfaceRange: [18, 38],  bedroomRange: [0, 0], guestRange: [1, 2], priceMultiplier: 0.5 },
  { type: "T2",      surfaceRange: [35, 60],  bedroomRange: [1, 1], guestRange: [2, 3], priceMultiplier: 0.8 },
  { type: "T3",      surfaceRange: [55, 90],  bedroomRange: [2, 2], guestRange: [3, 4], priceMultiplier: 1.2 },
  { type: "T4",      surfaceRange: [85, 130], bedroomRange: [3, 3], guestRange: [4, 6], priceMultiplier: 1.6 },
  { type: "Maison",  surfaceRange: [90, 200], bedroomRange: [3, 5], guestRange: [4, 8], priceMultiplier: 1.8 },
  { type: "Villa",   surfaceRange: [150, 350],bedroomRange: [4, 6], guestRange: [6,10], priceMultiplier: 3.0 },
  { type: "Loft",    surfaceRange: [50, 120], bedroomRange: [1, 2], guestRange: [2, 4], priceMultiplier: 1.3 },
];

const ADJECTIVES = [
  "Lumineux", "Élégant", "Moderne", "Rénové", "Contemporain", "Cosy",
  "Haussmannien", "Design", "Spacieux", "Raffiné", "Chaleureux", "Atypique",
  "Exceptionnel", "Unique", "Calme", "Authentique", "Charmant", "Stylé",
  "Épuré", "Luxueux", "Ensoleillé", "Insolite", "Coup de cœur",
];

const FEATURES_BY_TYPE: Record<string, string[]> = {
  Studio: ["avec mezzanine", "vue dégagée", "dans un hôtel particulier", "avec balcon privatif", "entièrement rénové", "proche métro", "cour intérieure", "lumineux", "tout équipé"],
  T2:     ["avec terrasse", "vue sur les toits", "avec parking", "calme et lumineux", "avec balcon", "en étage élevé", "avec cave", "jardin partagé"],
  T3:     ["avec balcon filant", "vue panoramique", "en rez-de-jardin", "avec parking double", "grande cuisine", "proche commerces", "avec cave et parking"],
  T4:     ["avec terrasse et vue", "en duplex", "avec garage double", "très grand séjour", "proche école", "avec bureau"],
  Maison: ["avec jardin arboré", "avec piscine", "avec garage", "plein centre", "proche plage", "avec veranda", "clé en main"],
  Villa:  ["avec piscine à débordement", "vue mer panoramique", "avec spa et jacuzzi", "avec terrain de pétanque", "entièrement climatisée", "avec pool house"],
  Loft:   ["industriel", "atelier d'artiste", "verrière d'époque", "en rez-de-chaussée", "hauteur sous plafond 4m", "avec terrasse privée", "dans ancienne usine"],
};

const DESCRIPTIONS_SHORT = [
  "Un appartement lumineux et soigneusement rénové, idéalement situé au cœur de la ville. La décoration intérieure marie chaleur et modernité pour un séjour ou une installation en toute sérénité.",
  "Coup de cœur garanti pour ce logement alliant charme et confort contemporain. Chaque détail a été pensé pour vous offrir une expérience résidentielle d'exception.",
  "Situé dans l'un des quartiers les plus recherchés, ce bien rare conjugue espace généreux, lumière naturelle et finitions haut de gamme. Un vrai chez-soi.",
  "Résidence calme et sécurisée, dans un immeuble de standing récent. Ce logement bénéficie d'une excellente orientation et d'une vue dégagée sur les toits.",
  "L'architecture et la décoration intérieure ont été confiées à un designer reconnu. L'ensemble dégage une atmosphère sereine et élégante, propice au bien-être quotidien.",
  "Un bien d'exception dans un quartier vivant. Entouré de commerces, restaurants et transports, ce logement offre un confort de vie remarquable.",
  "Idéal pour une installation durable ou un séjour prolongé, cet appartement bénéficie de toutes les commodités nécessaires au confort du quotidien.",
  "Magnifique propriété renovée avec goût, conservant le cachet de l'ancien tout en intégrant des équipements modernes. Une adresse incontournable.",
  "L'espace a été entièrement repensé pour maximiser la lumière et optimiser chaque mètre carré. Le résultat est bluffant de fonctionnalité et d'esthétique.",
  "Perché en étage élevé, ce logement offre un panorama exceptionnel sur la ville. Calme absolu, prestations soignées et environnement verdoyant.",
];

const HOST_NAMES = [
  "Sophie", "Thomas", "Marie", "Lucas", "Isabelle", "Philippe", "Camille",
  "Antoine", "Éléonore", "Christophe", "Aurélie", "Julien", "Nathalie",
  "Baptiste", "Céline", "Romain", "Laura", "Mathieu", "Alice", "Sébastien",
  "Emma", "Nicolas", "Charlotte", "Pierre", "Léa",
];

const HOST_AVATARS = [
  "photo-1438761681033-6461ffad8d80",
  "photo-1472099645785-5658abf4ff4e",
  "photo-1580489944761-15a19d654956",
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1544005313-94ddf0286df2",
  "photo-1506794778202-cad84cf45f1d",
  "photo-1500648767791-00dcc994a43e",
  "photo-1494790108377-be9c29b29330",
];

const RENTAL_MODES: ("court" | "long" | "both")[] = ["court", "long", "both", "both", "both", "court", "long", "both"];
const MIN_DURATIONS = ["1 mois", "3 mois", "6 mois", "12 mois"];
const CAUTIONS = ["1 mois", "2 mois", "3 mois"];
const MEMBER_SINCE = ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022"];

const ALL_AMENITIES = [
  "WiFi", "Parking", "Piscine", "Balcon", "Climatisation",
  "Cuisine équipée", "Lave-linge", "Espace de travail", "Télévision",
];

// Simple seeded pseudo-random helper (no randomness — fully deterministic)
function pick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

function range(min: number, max: number, seed: number): number {
  const steps = max - min;
  return min + (Math.abs(seed) % (steps + 1));
}

// ─── Generator ─────────────────────────────────────────────────────────────────

function generateApartments(): Apartment[] {
  const result: Apartment[] = [];
  const TARGET = 310;

  for (let i = 0; i < TARGET; i++) {
    const s1 = i * 7 + 3;
    const s2 = i * 13 + 5;
    const s3 = i * 17 + 11;
    const s4 = i * 23 + 7;
    const s5 = i * 31 + 19;

    const cityEntry = CITY_DATA[i % CITY_DATA.length];
    const neighborhood = pick(cityEntry.neighborhoods, s1);
    const typeEntry = TYPE_DATA[i % TYPE_DATA.length];
    const adjective = pick(ADJECTIVES, s2);
    const featureList = FEATURES_BY_TYPE[typeEntry.type];
    const feature = pick(featureList, s3);

    const surface = range(typeEntry.surfaceRange[0], typeEntry.surfaceRange[1], s4);
    const bedrooms = range(typeEntry.bedroomRange[0], typeEntry.bedroomRange[1], s5);
    const bathrooms = Math.max(1, Math.floor(bedrooms * 0.7));
    const guests = range(typeEntry.guestRange[0], typeEntry.guestRange[1], s1 + s2);

    const priceBase = Math.round(
      cityEntry.priceBase * typeEntry.priceMultiplier * (0.8 + (i % 5) * 0.12)
    );
    const price = Math.max(40, priceBase);
    const monthlyPriceBase = Math.round(
      cityEntry.monthlyBase * typeEntry.priceMultiplier * (0.85 + (i % 4) * 0.1)
    );
    const monthlyPrice = Math.max(400, monthlyPriceBase);

    const rating = Number((4.5 + (i % 10) * 0.05).toFixed(2));
    const reviewCount = 10 + (i % 200);

    // Amenities: pick 3–6
    const amenityCount = 3 + (i % 4);
    const amenities: string[] = [];
    for (let a = 0; a < amenityCount; a++) {
      const am = ALL_AMENITIES[(s1 + a * s2) % ALL_AMENITIES.length];
      if (!amenities.includes(am)) amenities.push(am);
    }

    const rentalMode = RENTAL_MODES[i % RENTAL_MODES.length];
    const furnished = (i % 3) !== 0;
    const chargesIncluses = (i % 4) === 0;
    const minDuration = pick(MIN_DURATIONS, s3);
    const caution = pick(CAUTIONS, s4);

    const hostName = pick(HOST_NAMES, s5);
    const hostAvatar = `https://images.unsplash.com/${pick(HOST_AVATARS, s1 + s3)}?w=150&h=150&fit=crop`;
    const superhost = (i % 5) === 0;
    const memberSince = pick(MEMBER_SINCE, s2);

    const title = `${typeEntry.type === "Studio" ? "Studio" : typeEntry.type} ${adjective} ${feature}`;

    result.push({
      id: `apt-${String(i + 1).padStart(3, "0")}`,
      title,
      location: { city: cityEntry.city, neighborhood },
      price,
      monthlyPrice: rentalMode !== "court" ? monthlyPrice : undefined,
      rating,
      reviewCount,
      surface,
      bedrooms,
      bathrooms,
      guests,
      type: typeEntry.type,
      amenities,
      description: pick(DESCRIPTIONS_SHORT, s1 + s3),
      images: pickImages(i),
      rentalMode,
      furnished: rentalMode !== "court" ? furnished : undefined,
      chargesIncluses: rentalMode !== "court" ? chargesIncluses : undefined,
      minDuration: rentalMode !== "court" ? minDuration : undefined,
      caution: rentalMode !== "court" ? caution : undefined,
      host: {
        name: hostName,
        avatar: hostAvatar,
        joined: `Membre depuis ${memberSince}`,
        superhost,
      },
    });
  }

  return result;
}

export const apartments: Apartment[] = generateApartments();
export const allApartments: Apartment[] = apartments;
