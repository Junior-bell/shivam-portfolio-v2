import { useState } from "react"
import { motion } from "framer-motion"
import { FiExternalLink, FiGithub, FiChevronDown, FiChevronUp } from "react-icons/fi"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)
  const reducedMotion = useReducedMotion()

  const statusColors = {
    BETA: "text-rust-orange border-rust-orange/30",
    DEV: "text-dusty-teal border-dusty-teal/30",
    LIVE: "text-muted-gold border-muted-gold/30",
  }

  return (
    <motion.div
      initial={reducedMotion ? {} : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={reducedMotion ? {} : { y: -5 }}
      className="group relative bg-card-bg border border-muted-gold/10 rounded-xl overflow-hidden hover:border-muted-gold/30 transition-all duration-500 glow-gold-hover"
    >
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between mb-4">
          <h3 className="font-display text-xl md:text-2xl font-bold text-off-white group-hover:text-muted-gold transition-colors duration-300">
            {project.title}
          </h3>
          {project.status && (
            <span
              className={`text-xs font-mono px-2 py-1 border rounded ${
                statusColors[project.status] || "text-light-gray border-light-gray/30"
              }`}
            >
              {project.status}
            </span>
          )}
        </div>

        <p className="text-light-gray font-body leading-relaxed mb-4">
          {project.description}
        </p>

        {project.features && (
          <>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 text-sm font-mono text-muted-gold hover:text-brass transition-colors mb-3"
              aria-expanded={expanded}
              aria-label={`Toggle features for ${project.title}`}
            >
              {expanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
              Features
            </button>
            {expanded && (
              <motion.ul
                initial={reducedMotion ? {} : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-2 mb-4 ml-4"
              >
                {project.features.map((feature, i) => (
                  <li
                    key={i}
                    className="text-sm text-light-gray font-body flex items-start gap-2"
                  >
                    <span className="text-muted-gold mt-1">&#9656;</span>
                    {feature}
                  </li>
                ))}
              </motion.ul>
            )}
          </>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono text-muted-gold bg-muted-gold/5 border border-muted-gold/20 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-mono text-light-gray hover:text-muted-gold transition-colors"
            aria-label={`${project.title} GitHub repository`}
          >
            <FiGithub size={16} />
            Source
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-mono text-light-gray hover:text-muted-gold transition-colors"
            aria-label={`${project.title} live demo`}
          >
            <FiExternalLink size={16} />
            Live Demo
          </a>
        </div>
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-t from-muted-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        aria-hidden="true"
      />
    </motion.div>
  )
}
