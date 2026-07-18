import { motion } from "framer-motion"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function StatCard({ stat, index }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={reducedMotion ? {} : { opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center p-6"
    >
      <div className="text-3xl md:text-4xl font-display font-bold text-muted-gold mb-2">
        {stat.value}
      </div>
      <div className="text-sm font-mono text-light-gray tracking-wider uppercase">
        {stat.label}
      </div>
    </motion.div>
  )
}
