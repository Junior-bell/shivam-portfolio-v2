import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FiSearch } from "react-icons/fi"
import SectionTitle from "../components/SectionTitle"
import ProjectCard from "../components/ProjectCard"
import { projects } from "../data/portfolio"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function Projects() {
  const [filter, setFilter] = useState("All")
  const [search, setSearch] = useState("")
  const reducedMotion = useReducedMotion()

  const allTechs = useMemo(() => {
    const techs = new Set()
    projects.forEach((p) => p.techStack.forEach((t) => techs.add(t)))
    return ["All", ...Array.from(techs)]
  }, [])

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesTech = filter === "All" || p.techStack.includes(filter)
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      return matchesTech && matchesSearch
    })
  }, [filter, search])

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 z-10"
      aria-label="Projects"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="03"
          title="Projects"
          subtitle="A collection of projects I've built and contributed to."
        />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {allTechs.map((tech) => (
              <button
                key={tech}
                onClick={() => setFilter(tech)}
                className={`px-4 py-2 text-xs font-mono tracking-wider uppercase rounded-full border transition-all duration-300 ${
                  filter === tech
                    ? "bg-muted-gold text-deep-black border-muted-gold font-semibold"
                    : "bg-transparent text-light-gray border-muted-gold/20 hover:border-muted-gold/50 hover:text-muted-gold"
                }`}
                aria-pressed={filter === tech}
              >
                {tech}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <FiSearch
              className="absolute left-3 top-1/2 -translate-y-1/2 text-light-gray"
              size={16}
            />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-card-bg border border-muted-gold/20 rounded-full text-sm font-body text-off-white placeholder-light-gray/50 focus:outline-none focus:border-muted-gold/50 transition-colors"
              aria-label="Search projects"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={filter + search}
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? {} : { opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-light-gray font-mono text-lg">
              No projects found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
