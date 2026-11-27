import { Hero } from "../sections/Hero";
import { About } from "../sections/About";
import { Services } from "../sections/Services";
import { Projects } from "../sections/Projects";
import { Principles } from "../sections/Principles";
import { Stack } from "../sections/Stack";
import { Education } from "../sections/Education";
import { Contact } from "../sections/Contact";

export function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Principles />
      <Stack />
      <Education />
      <Contact />
    </>
  );
}
