import SectionTitle from "../components/SectionTitle"
import CertificationCard from "../components/CertificationCard"
import { certifications } from "../data/portfolio"

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative py-24 md:py-32 z-10"
      aria-label="Certifications"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="06"
          title="Certifications"
          subtitle="Professional certifications and credentials."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <CertificationCard key={cert.id} cert={cert} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
