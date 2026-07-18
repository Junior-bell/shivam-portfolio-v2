import SectionTitle from "../components/SectionTitle"
import TimelineItem from "../components/TimelineItem"
import { education } from "../data/portfolio"

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-24 md:py-32 z-10"
      aria-label="Education"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="05"
          title="Education"
          subtitle="My academic background and qualifications."
        />

        <div className="relative">
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-muted-gold/30 via-muted-gold/10 to-transparent"
            aria-hidden="true"
          />
          <div className="space-y-12">
            {education.map((edu, i) => (
              <TimelineItem key={edu.id} item={edu} index={i} type="education" />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
