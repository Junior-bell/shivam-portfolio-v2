import { motion } from "framer-motion"
import { FiStar } from "react-icons/fi"
import SectionTitle from "../components/SectionTitle"
import { achievements } from "../data/portfolio"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function Achievements() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="achievements"
      className="relative py-24 md:py-32 z-10"
      aria-label="Achievements"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="07"
          title="Achievements"
          subtitle="Milestones and accomplishments."
        />

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, i) => (
            <motion.div
              key={achievement.id}
              initial={reducedMotion ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={reducedMotion ? {} : { y: -5 }}
              className="group bg-card-bg border border-muted-gold/10 rounded-xl p-6 hover:border-muted-gold/30 transition-all duration-500 glow-gold-hover text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-muted-gold/10 flex items-center justify-center group-hover:bg-muted-gold/20 transition-colors">
                <FiStar className="text-muted-gold" size={24} />
              </div>
              <h3 className="font-display text-lg font-bold text-off-white group-hover:text-muted-gold transition-colors mb-2">
                {achievement.title}
              </h3>
              <p className="text-sm text-light-gray font-body leading-relaxed">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
