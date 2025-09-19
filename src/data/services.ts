export interface Service {
  id: number;
  name: string;
  description: string;
  price: number;
  duration: string;
  image: string;
  category: string;
}

export const services: Service[] = [
  {
    id: 1,
    name: "Aide au ménage",
    description: "Service de ménage professionnel pour maintenir votre maison propre et ordonnée",
    price: 25,
    duration: "1h",
    image: "https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Entretien"
  },
  {
    id: 2,
    name: "Aide à la personne âgée",
    description: "Assistance quotidienne et soutien pour les personnes âgées à domicile",
    price: 28,
    duration: "2h",
    image: "https://images.pexels.com/photos/7551617/pexels-photo-7551617.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Assistance"
  },
  {
    id: 3,
    name: "Garde d'enfants",
    description: "Service de garde d'enfants professionnel et attentionné à domicile",
    price: 22,
    duration: "3h",
    image: "https://images.pexels.com/photos/3663038/pexels-photo-3663038.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Garde"
  },
  {
    id: 4,
    name: "Soutien scolaire",
    description: "Accompagnement pédagogique personnalisé pour la réussite scolaire",
    price: 30,
    duration: "1h30",
    image: "https://images.pexels.com/photos/8422394/pexels-photo-8422394.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Éducation"
  },
  {
    id: 5,
    name: "Jardinage",
    description: "Entretien professionnel de votre jardin et espaces verts",
    price: 35,
    duration: "2h",
    image: "https://images.pexels.com/photos/6231870/pexels-photo-6231870.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Extérieur"
  },
  {
    id: 6,
    name: "Aide administrative",
    description: "Assistance pour gérer vos documents et démarches administratives",
    price: 32,
    duration: "1h",
    image: "https://images.pexels.com/photos/8867431/pexels-photo-8867431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    category: "Administration"
  }
];
