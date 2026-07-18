import { motion } from "framer-motion"
import { FiGithub, FiLinkedin, FiDownload, FiArrowDown, FiMail } from "react-icons/fi"
import GlowingButton from "../components/GlowingButton"
import { personalInfo } from "../data/portfolio"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function Hero() {
  const reducedMotion = useReducedMotion()

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15 },
    },
  }

  const itemVariants = reducedMotion
    ? {}
    : {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden z-10"
      aria-label="Hero section"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-deep-black/50 to-deep-black pointer-events-none" />

      <motion.div
        variants={reducedMotion ? {} : containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <motion.div
          variants={itemVariants}
          className="mb-6"
        >
          <span className="inline-block font-mono text-sm md:text-base text-muted-gold tracking-[0.3em] uppercase animate-pulse-glow">
            Java Full Stack Developer
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-off-white leading-none mb-6"
        >
          <span className="block">Shivam</span>
          <span className="block text-gradient mt-2">Wagh</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-light-gray font-body max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Building scalable backend systems and modern responsive web applications
          with clean architecture and intuitive user experiences.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <GlowingButton
            variant="primary"
            onClick={() =>
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
          </GlowingButton>
          <GlowingButton
            variant="outline"
            href={personalInfo.resume}
          >
            <FiDownload size={16} />
            Resume
          </GlowingButton>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-6"
        >
          {[
            { icon: FiGithub, href: personalInfo.github, label: "GitHub" },
            { icon: FiLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
            { icon: FiMail, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-gray hover:text-muted-gold transition-colors"
              aria-label={label}
            >
              <Icon size={22} />
            </a>
          ))}
        </motion.div>
      </motion.div>

      <motion.button
        initial={reducedMotion ? {} : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        onClick={() =>
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-light-gray hover:text-muted-gold transition-colors animate-float"
        aria-label="Scroll to about section"
      >
        <FiArrowDown size={24} />
      </motion.button>
    </section>
  )
}
