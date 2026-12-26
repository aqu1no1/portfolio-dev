import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Intro } from "@/components/sections/Intro";
import { Unect } from "@/components/sections/Unect";
import { G4tech } from "@/components/sections/G4tech";
import { Projects } from "@/components/sections/Projects";
import { Layers } from "@/components/sections/Layers";
import { Stack } from "@/components/sections/Stack";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { ProblemSolving } from "@/components/sections/ProblemSolving";
import { Road } from "@/components/sections/Road";
import { Mechatronics } from "@/components/sections/Mechatronics";
import { Now } from "@/components/sections/Now";
import { Recommendations } from "@/components/sections/Recommendations";
import { Contact } from "@/components/sections/Contact";
import { showProblemSolving } from "@/data/profile";

export const revalidate = 21600;

export default function Home() {
  return (
    <>
      <Navbar />
      <Intro />
      <main className="mx-auto max-w-[1208px] px-6">
        <Unect />
        <G4tech />
        <Projects />
        <Layers />
        <Stack />
        <GitHubActivity />
        {showProblemSolving && <ProblemSolving />}
        <Road />
        <Mechatronics />
        <Now />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
