import {
  siAngular,
  siBruno,
  siC,
  siCplusplus,
  siCss,
  siDocker,
  siDotnet,
  siExpo,
  siExpress,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siJest,
  siLinux,
  siMongodb,
  siMysql,
  siNestjs,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siTailwindcss,
  siTypeorm,
  siTypescript,
  siVitest,
} from "simple-icons";

const AZURE_PATH =
  "M6.5 19a4.5 4.5 0 0 1-.68-8.95A6 6 0 0 1 17.4 8.6 5.2 5.2 0 0 1 18 19H6.5z";

const icons = {
  typescript: siTypescript.path,
  javascript: siJavascript.path,
  html: siHtml5.path,
  css: siCss.path,
  react: siReact.path,
  expo: siExpo.path,
  tailwind: siTailwindcss.path,
  nestjs: siNestjs.path,
  node: siNodedotjs.path,
  express: siExpress.path,
  postgresql: siPostgresql.path,
  mysql: siMysql.path,
  mongodb: siMongodb.path,
  typeorm: siTypeorm.path,
  prisma: siPrisma.path,
  jest: siJest.path,
  vitest: siVitest.path,
  postman: siPostman.path,
  bruno: siBruno.path,
  docker: siDocker.path,
  azure: AZURE_PATH,
  git: siGit.path,
  github: siGithub.path,
  linux: siLinux.path,
  java: siOpenjdk.path,
  c: siC.path,
  cplusplus: siCplusplus.path,
  dotnet: siDotnet.path,
  angular: siAngular.path,
} as const;

export type TechIconName = keyof typeof icons;

type TechIconProps = {
  name: TechIconName;
  size?: number;
  className?: string;
};

export function TechIcon({ name, size = 16, className = "" }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={icons[name]} />
    </svg>
  );
}
