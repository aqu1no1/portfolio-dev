import type { Text } from "@/types/content";

export type Recommendation = {
  name: string;
  initials: string;
  photo?: string;
  linkedin: string;
  role: Text;
  context: Text;
  comment: Text;
};

export const recommendations: Recommendation[] = [
  {
    name: "Guilherme Andriotti",
    initials: "GA",
    photo: "/images/recommendations/guilherme-andriotti.jpg",
    linkedin: "https://www.linkedin.com/in/guilherme-chizzolini-andreotti-90481823b/",
    role: { en: "Junior Developer · G4tech", pt: "Desenvolvedor Júnior · G4tech" },
    context: { en: "work · G4tech", pt: "trabalho · G4tech" },
    comment: {
      en: "I had the opportunity to work with Maurício, and he is an excellent example of a positive experience in the field! He learns fast and is always looking to evolve and become a better professional, even when the environment doesn't favor that growth. He is also a great friend, both for good conversations and for working as a team. He's the kind of person who adds not only professionally, but also in everyday life. Without a doubt, someone well worth working with!",
      pt: "Tive a oportunidade de trabalhar com o Maurício, e ele é um excelente exemplo de experiência positiva na área! É uma pessoa que aprende rápido e que está sempre buscando evoluir e se tornar um profissional melhor, mesmo quando o ambiente não favorece esse crescimento. Além disso, é um ótimo amigo, tanto para boas conversas quanto para o desenvolvimento em equipe. É o tipo de pessoa que agrega não só profissionalmente, mas também no dia a dia. Sem dúvidas, alguém com quem vale muito a pena trabalhar!",
    },
  },
  {
    name: "Henrique Godoy",
    initials: "HG",
    photo: "/images/recommendations/henrique-godoy.jpg",
    linkedin: "https://www.linkedin.com/in/henriquegodoy/",
    role: { en: "Product Manager | Business Developer · G4tech", pt: "Gerente de Produtos | Desenvolvedor de Negócios · G4tech" },
    context: { en: "work · G4tech", pt: "trabalho · G4tech" },
    comment: {
      en: "About two years ago, at G4tech, I worked as Product Manager on projects in which Maurício took part with us in the planning and development stages.\n\nUsing the agile SCRUM methodology, we worked on building products made up of web platforms, mobile apps and the entire backend structure, including APIs, authentication (Auth), queues, jobs and integrations with third-party services.",
      pt: "Há cerca de dois anos, na G4tech, atuei como Product Manager em projetos nos quais o Maurício participou conosco das etapas de planejamento e desenvolvimento.\n\nUtilizando a metodologia ágil SCRUM, trabalhamos na construção de produtos compostos por plataformas Web, aplicativos mobile e toda a estrutura de backend, incluindo APIs, autenticação (Auth), filas, Jobs e integrações com serviços de terceiros.",
    },
  },
  {
    name: "Thiago Graciano",
    initials: "TG",
    photo: "/images/recommendations/thiago-graciano.jpg",
    linkedin: "https://www.linkedin.com/in/thiago-graciano-eng/",
    role: {
      en: "Front-end Advisor · incoming Management Manager (2027.1) · Unect Jr.",
      pt: "Assessor de Front-end · próximo Gerente de Gestão (2027.1) · Unect Jr.",
    },
    context: { en: "junior enterprise · Unect Jr.", pt: "empresa júnior · Unect Jr." },
    comment: {
      en: "I was lucky to have Maurício as my development mentor during my trainee period at Unect Jr. Even with a busy schedule, he always showed a lot of attention, patience and calm when teaching. Besides that, it was always excellent to work alongside him on all the systems and apps we worked on together.",
      pt: "Tive a sorte de ter o Maurício como padrinho de desenvolvimento durante meu trainee na Unect Jr. Mesmo sendo corrido, sempre demonstrou muita atenção, paciência e tranquilidade em ensinar. Além disso, sempre foi excelente trabalhar ao lado dele em todos os sistemas e aplicativos que trabalhamos juntos.",
    },
  },
  {
    name: "Otávio Luiz Gonzaga",
    initials: "OG",
    photo: "/images/recommendations/otavio-gonzaga.jpg",
    linkedin: "https://www.linkedin.com/in/otaviogonzaga/",
    role: { en: "Junior Full Stack Developer · G4tech", pt: "Desenvolvedor Fullstack Júnior · G4tech" },
    context: { en: "work · G4tech", pt: "trabalho · G4tech" },
    comment: {
      en: "A professional of enviable dedication and effort. I worked with him, both of us in software development, and I could witness his full ability not only to understand and solve the daily problems we deal with, but also the dedication and discipline with which he keeps always learning, always going further both in the quality of the work delivered and in the knowledge acquired through study and practice. He also stands out for his communication and his ability to maintain good relationships in professional and academic environments and among friends. I recommended him as my colleague in the past and I continue to recommend him even more now, given his ability to quickly learn and adapt to situations and environments.",
      pt: "Profissional de dedicação e esforço invejáveis. Trabalhei com ele, ambos no desenvolvimento de Software, e pude testemunhar a plena capacidade não só de compreender e resolver os problemas diários com os quais lidamos mas também a dedicação e a disciplina com a qual se mantém sempre em aprendizado, sempre indo além tanto na qualidade do trabalho prestado como no conhecimento adquirido nos estudos e prática. Além disso, destaca-se pela sua comunicação e capacidade de manter boas relações no ambiente profissional, acadêmico e entre amigos. Recomendei como meu colega no passado e continuo a recomendar ainda mais agora, visto a capacidade de rapidamente aprender e se adaptar a situações e ambientes.",
    },
  },
  {
    name: "Vinicius Antonio de Oliveira",
    initials: "VO",
    photo: "/images/recommendations/vinicius-oliveira.jpg",
    linkedin: "https://www.linkedin.com/in/vinicius-antonio-de-oliveira/",
    role: { en: "Junior Developer · BIP Brasil", pt: "Desenvolvedor Júnior · BIP Brasil" },
    context: { en: "university · Software Engineering", pt: "faculdade · Engenharia de Software" },
    comment: {
      en: "I know Maurício from university and I really admire his initiative to go beyond what is taught in the classroom, always seeking new knowledge and putting what he learns into practice. He is someone I really enjoy exchanging ideas about technology with and discussing different solutions to a problem. Besides being a great friend, he is a dedicated, committed professional who is always looking to evolve. Without a doubt, someone I would recommend to be part of any team.",
      pt: "Conheço o Maurício da faculdade e admiro muito sua iniciativa de ir além do que é ensinado em sala de aula, buscando sempre novos conhecimentos e colocando em prática o que aprende. É uma pessoa com quem gosto muito de trocar ideias sobre tecnologia e discutir diferentes soluções para um problema. Além de ser um grande amigo, é um profissional dedicado, comprometido e que está sempre buscando evoluir. Sem dúvidas, alguém que eu recomendaria para fazer parte de qualquer equipe.",
    },
  },
];
