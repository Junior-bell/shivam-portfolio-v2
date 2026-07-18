import { motion } from "framer-motion"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function SkillCard({ category, skills, index }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={reducedMotion ? {} : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={reducedMotion ? {} : { y: -5 }}
      className="group bg-card-bg border border-muted-gold/10 rounded-xl p-6 hover:border-muted-gold/30 transition-all duration-500 glow-gold-hover"
    >
      <h3 className="font-display text-lg text-muted-gold mb-4 tracking-wider uppercase">
        {category}
      </h3>
      <div className="space-y-3">
        {skills.map((skill, i) => (
          <motion.div
            key={skill}
            initial={reducedMotion ? {} : { opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.1 + i * 0.05 }}
            className="group/item"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-body text-off-white group-hover/item:text-muted-gold transition-colors">
                {skill}
              </span>
            </div>
            <div className="h-1.5 bg-deep-black rounded-full overflow-hidden">
              <motion.div
                initial={reducedMotion ? { width: "85%" } : { width: 0 }}
                whileInView={{ width: "85%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 + i * 0.05, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-muted-gold via-brass to-rust-orange rounded-full"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
