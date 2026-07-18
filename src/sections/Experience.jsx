import SectionTitle from "../components/SectionTitle"
import TimelineItem from "../components/TimelineItem"
import { experience } from "../data/portfolio"

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 md:py-32 z-10"
      aria-label="Experience"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="04"
          title="Experience"
          subtitle="My professional journey and the organizations I've worked with."
        />

        <div className="relative">
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-muted-gold/30 via-muted-gold/10 to-transparent"
            aria-hidden="true"
          />
          <div className="space-y-12">
            {experience.map((exp, i) => (
              <TimelineItem key={exp.id} item={exp} index={i} type="experience" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
