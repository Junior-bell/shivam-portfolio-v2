import { motion } from "framer-motion"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function TimelineItem({ item, index, type = "experience" }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={reducedMotion ? {} : { opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative pl-8 md:pl-0"
    >
      <div
        className={`md:flex items-start gap-8 ${
          index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
        }`}
      >
        <div className="hidden md:block w-1/2" />

        <div className="md:w-1/2">
          <div className="relative bg-card-bg border border-muted-gold/10 rounded-xl p-6 hover:border-muted-gold/30 transition-all duration-500 glow-gold-hover group">
            <div className="absolute -left-8 md:left-auto md:-right-3 top-6 w-6 h-6 rounded-full bg-deep-black border-2 border-muted-gold flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-muted-gold animate-pulse-glow" />
            </div>

            {type === "experience" && (
              <>
                <span className="text-xs font-mono text-muted-gold tracking-wider">
                  {item.period}
                </span>
                <h3 className="text-xl font-display font-bold text-off-white mt-1 group-hover:text-muted-gold transition-colors">
                  {item.role}
                </h3>
                <p className="text-sm font-mono text-light-gray mt-1 mb-3">
                  {item.organization}
                </p>
                <ul className="space-y-2">
                  {item.description.map((desc, i) => (
                    <li
                      key={i}
                      className="text-sm text-light-gray font-body flex items-start gap-2"
                    >
                      <span className="text-muted-gold mt-1.5 shrink-0">&#9656;</span>
                      {desc}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {type === "education" && (
              <>
                <span className="text-xs font-mono text-muted-gold tracking-wider">
                  {item.year}
                </span>
                <h3 className="text-xl font-display font-bold text-off-white mt-1 group-hover:text-muted-gold transition-colors">
                  {item.degree}
                </h3>
                <p className="text-sm font-mono text-light-gray mt-1">{item.field}</p>
                <p className="text-sm text-light-gray font-body mt-2">
                  {item.institution}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
