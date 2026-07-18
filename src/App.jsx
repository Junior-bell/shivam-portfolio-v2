import MainLayout from "./layouts/MainLayout"
import Hero from "./sections/Hero"
import About from "./sections/About"
import Skills from "./sections/Skills"
import Projects from "./sections/Projects"
import Experience from "./sections/Experience"
import Education from "./sections/Education"
import Certifications from "./sections/Certifications"
import Achievements from "./sections/Achievements"
import Contact from "./sections/Contact"

export default function App() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Achievements />
      <Contact />
    </MainLayout>
  )
}
