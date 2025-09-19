export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marie Durand",
    role: "Cliente régulière",
    content: "Je fais appel à leurs services de ménage depuis 6 mois, et la qualité est toujours au rendez-vous. Les intervenants sont ponctuels et professionnels !",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5
  },
  {
    id: 2,
    name: "Jean Mercier",
    role: "Père de famille",
    content: "Le service de garde d'enfants a été une vraie solution pour notre famille. Notre fille adore leur intervenante !",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5
  },
  {
    id: 3,
    name: "Élise Lambert",
    role: "Fille de personne âgée",
    content: "L'aide à domicile pour ma mère est excellente. Elle a retrouvé de l'autonomie et du bien-être grâce à leurs services attentionnés.",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 4
  },
  {
    id: 4,
    name: "Thomas Martin",
    role: "Parent d'élève",
    content: "Le soutien scolaire a permis à mon fils de progresser significativement en mathématiques. Je recommande vivement !",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5
  }
];
