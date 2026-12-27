import type { Text } from "@/types/content";

export type Recommendation = {
  name: string;
  initials: string;
  photo?: string;
  role: Text;
  context: Text;
  comment: Text;
  traits: Text[];
};

export const recommendations: Recommendation[] = [
  {
    name: "Guilherme Andriotti",
    initials: "GA",
    photo: "/images/recommendations/guilherme-andriotti.jpg",
    role: { en: "Junior Developer · G4tech", pt: "Desenvolvedor Júnior · G4tech" },
    context: { en: "work · G4tech", pt: "trabalho · G4tech" },
    comment: {
      en: "I had the opportunity to work with Maurício, and he is an excellent example of a positive experience in the field! He learns fast and is always looking to evolve and become a better professional, even when the environment doesn't favor that growth. He is also a great friend, both for good conversations and for working as a team. He's the kind of person who adds not only professionally, but also in everyday life. Without a doubt, someone well worth working with!",
      pt: "Tive a oportunidade de trabalhar com o Maurício, e ele é um excelente exemplo de experiência positiva na área! É uma pessoa que aprende rápido e que está sempre buscando evoluir e se tornar um profissional melhor, mesmo quando o ambiente não favorece esse crescimento. Além disso, é um ótimo amigo, tanto para boas conversas quanto para o desenvolvimento em equipe. É o tipo de pessoa que agrega não só profissionalmente, mas também no dia a dia. Sem dúvidas, alguém com quem vale muito a pena trabalhar!",
    },
    traits: [
      { en: "fast learner", pt: "aprende rápido" },
      { en: "always evolving", pt: "sempre evoluindo" },
      { en: "team player", pt: "trabalho em equipe" },
    ],
  },
];
