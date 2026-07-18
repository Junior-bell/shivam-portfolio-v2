import SectionTitle from "../components/SectionTitle"
import SkillCard from "../components/SkillCard"
import { skills } from "../data/portfolio"

export default function Skills() {
  const categories = Object.entries(skills)

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 z-10"
      aria-label="Skills"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="02"
          title="Skills & Expertise"
          subtitle="Technologies and tools I work with on a daily basis."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map(([category, categorySkills], i) => (
            <SkillCard
              key={category}
              category={category}
              skills={categorySkills}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
