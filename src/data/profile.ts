
export const profile = {
  name: "Maurício Aquino",
  fullName: "Mauricio Alves de Aquino",
  domain: "aquino.dev",
  siteUrl: "https://aquino-dev.com.br",
  email: "contato.aqu1no1dev@gmail.com",
  github: "https://github.com/aqu1no1",
  githubUsername: "aqu1no1",
  linkedin: "https://www.linkedin.com/in/mauricio-aquino-b426a9265/",
  photo: "/images/me.jpg" as string | null,
  resume: null as string | null,
  leetcodeUsername: null as string | null,
  beecrowdId: null as string | null,
};

export const showProblemSolving = profile.leetcodeUsername !== null || profile.beecrowdId !== null;
