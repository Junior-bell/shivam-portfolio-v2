import { motion } from "framer-motion"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function SectionTitle({ number, title, subtitle }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={reducedMotion ? {} : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="mb-16"
    >
      <div className="flex items-center gap-4 mb-4">
        <span className="text-muted-gold font-mono text-sm tracking-widest">
          {number}
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-muted-gold/50 to-transparent" />
      </div>
      <h2 className="font-display text-3xl md:text-5xl font-bold text-off-white uppercase tracking-wider">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-light-gray font-body max-w-2xl text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
