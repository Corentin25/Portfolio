import { Hero } from "../../sections/Hero/Hero";
import { Projects } from "../../sections/Projects/Projects";
import { SkillsMarquee } from "../../sections/SkillsMarquee/SkillsMarquee";

export const HomePage = () => {
  return (
    <>
      <title>Corentin Busi | Développeur Web Front-End</title>
      <Hero />
      <SkillsMarquee />
      <Projects />
    </>
  );
};
