import { motion } from "framer-motion"
import { FiAward } from "react-icons/fi"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function CertificationCard({ cert, index }) {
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
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-muted-gold/10 flex items-center justify-center shrink-0 group-hover:bg-muted-gold/20 transition-colors">
          <FiAward className="text-muted-gold" size={24} />
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-off-white group-hover:text-muted-gold transition-colors">
            {cert.title}
          </h3>
          <p className="text-sm font-mono text-muted-gold mt-1">{cert.issuer}</p>
          <p className="text-xs text-light-gray font-mono mt-1">{cert.year}</p>
          <p className="text-sm text-light-gray font-body mt-3 leading-relaxed">
            {cert.description}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
