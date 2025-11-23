export type ApartmentType = 'F2' | 'F3' | 'F4' | 'Attique';

export interface Apartment {
  id: string;
  type: ApartmentType;
  surface: string;
  floor: string;
  bloc: string;
  image: string;
  price?: string; // Optional for now
  features: string[];
  description: string;
}

export const apartments: Apartment[] = [
  {
    id: 'f2-a',
    type: 'F2',
    surface: '51.53 m²',
    floor: 'Rez-de-chaussée',
    bloc: 'A',
    image: 'attached_assets/generated_images/3d_architectural_floor_plan_top_view.png',
    features: ['Salon spacieux', 'Cuisine moderne', 'Suite parentale'],
    description: 'Un F2 idéal pour un couple ou un investissement locatif, situé au rez-de-chaussée pour un accès facile.'
  },
  {
    id: 'f3-c',
    type: 'F3',
    surface: '78.40 m²',
    floor: 'RDC, 2ème, 4ème',
    bloc: 'A',
    image: 'attached_assets/generated_images/3d_architectural_floor_plan_top_view.png',
    features: ['Double façade', 'Balcon', 'Séjour lumineux'],
    description: 'Appartement F3 spacieux avec une distribution optimisée des pièces.'
  },
  {
    id: 'f3-a',
    type: 'F3',
    surface: '71.75 m²',
    floor: '2ème étage',
    bloc: 'A',
    image: 'attached_assets/generated_images/3d_architectural_floor_plan_top_view.png',
    features: ['Vue dégagée', 'Salon 17m²', 'Cuisine équipée'],
    description: 'Appartement confortable au 2ème étage offrant calme et sérénité.'
  },
  {
    id: 'f4-main',
    type: 'F4',
    surface: '141.85 m²',
    floor: '4ème étage',
    bloc: 'A',
    image: 'attached_assets/generated_images/3d_architectural_floor_plan_top_view.png',
    features: ['Grand Standing', 'Suite parentale', 'Double sanitaire', 'Vue panoramique'],
    description: 'Le summum du confort avec cet immense F4 de plus de 140m².'
  },
  {
    id: 'attique-f4',
    type: 'Attique',
    surface: '150.00 m²',
    floor: 'Dernier étage',
    bloc: 'A',
    image: 'attached_assets/generated_images/3d_architectural_floor_plan_top_view.png',
    features: ['Terrasse privée', 'Vue mer/dunes', 'Privacy totale'],
    description: 'Penthouse d\'exception avec une terrasse spectaculaire.'
  }
];
