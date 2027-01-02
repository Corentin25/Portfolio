import { About } from "../../sections/About/About";
import { Contact } from "../../sections/Contact/Contact";
import { Hero } from "../../sections/Hero/Hero";
import { Projects } from "../../sections/Projects/Projects";
import { SkillsMarquee } from "../../sections/SkillsMarquee/SkillsMarquee";
import { Testimonials } from "../../sections/Testimonials/Testimonials";

export const HomePage = () => {
  return (
    <>
      <title>Corentin Busi | Développeur Web Front-End</title>
      <Hero />
      <SkillsMarquee />
      <Projects />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
};
