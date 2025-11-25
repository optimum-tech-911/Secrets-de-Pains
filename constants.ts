import { Review, Product, HourData } from './types';

const asset = (file: string) => new URL(`./src/${file}`, import.meta.url).href;

export const BAKERY_INFO = {
  name: "Secrets de Pains",
  tagline: "Boulangerie · Pâtisserie · Sandwicherie",
  address: "13 Rue Gambetta, 34200 Sète, France",
  altAddress: "77 Boulevard Camille Blanc, 34200 Sète",
  phone: "+33 4 67 43 88 82",
  hours: "Lun - Sam: 06h30 - 20h00 | Dim: 06h30 - 18h00",
  description: "Située à deux pas des Halles centrales de Sète, Secrets de Pains vous propose une offre diversifiée de pains artisanaux, viennoiseries dorées et une formule déjeuner rapide et savoureuse.",
  googleMapUrl: "https://www.google.com/maps?q=https://maps.app.goo.gl/VimySVSmRfTuWJi38&output=embed"
};

export const REVIEWS: Review[] = [
  { id: 1, author: "Client Petit Futé", rating: 4.7, text: "Excellent accueil et viennoiseries délicieuses. Une vraie boulangerie artisanale.", source: "Petit Futé" },
  { id: 2, author: "Visiteur Ici7.fr", rating: 4.0, text: "Idéal pour le déjeuner, les sandwichs sont frais et les tielles sont locales !", source: "Ici7.fr" },
  { id: 3, author: "Sophie L.", rating: 5.0, text: "Le pain de campagne est incroyable, croustillant et moelleux.", source: "Google" },
];

export const PRODUCTS: Product[] = [
  { 
    id: 1, 
    name: "Pain de Campagne", 
    category: "boulangerie", 
    description: "Farine bio, levain naturel, cuisson sur sole.", 
    image: asset('5848337253799758853.jpg') 
  },
  { 
    id: 2, 
    name: "Tielle Sétoise", 
    category: "snacking", 
    description: "Spécialité locale aux poulpes et sauce tomate épicée.", 
    image: asset('5848337253799758856.jpg') 
  },
  { 
    id: 3, 
    name: "Croissant au Beurre", 
    category: "patisserie", 
    description: "Feuilletage pur beurre AOP, croustillant et fondant.", 
    image: asset('5848337253799758855.jpg') 
  },
  { 
    id: 4, 
    name: "Formule Déjeuner", 
    category: "snacking", 
    description: "Sandwich ou salade + Boisson + Dessert.", 
    image: asset('5848337253799758857.jpg') 
  },
  { 
    id: 5, 
    name: "Baguette Tradition", 
    category: "boulangerie", 
    description: "La classique, pétrie chaque matin.", 
    image: asset('5848337253799758858.jpg') 
  },
  { 
    id: 6, 
    name: "Tarte aux Fruits", 
    category: "patisserie", 
    description: "Fruits de saison sur crème pâtissière légère.", 
    image: asset('5848337253799758862.jpg') 
  },
];

export const BUSY_HOURS: HourData[] = [
  { time: '06h', busyness: 20 },
  { time: '07h', busyness: 60 },
  { time: '08h', busyness: 90 },
  { time: '09h', busyness: 70 },
  { time: '10h', busyness: 40 },
  { time: '11h', busyness: 30 },
  { time: '12h', busyness: 95 },
  { time: '13h', busyness: 85 },
  { time: '14h', busyness: 40 },
  { time: '15h', busyness: 30 },
  { time: '16h', busyness: 50 },
  { time: '17h', busyness: 75 },
  { time: '18h', busyness: 60 },
  { time: '19h', busyness: 45 },
];
