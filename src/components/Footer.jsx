import { motion } from "framer-motion"
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi"
import { personalInfo } from "../data/portfolio"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function Footer() {
  const reducedMotion = useReducedMotion()

  const socialLinks = [
    { icon: FiGithub, href: personalInfo.github, label: "GitHub" },
    { icon: FiLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    { icon: FiMail, href: `mailto:${personalInfo.email}`, label: "Email" },
  ]

  return (
    <footer className="relative z-10 border-t border-muted-gold/10 bg-deep-black/80" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <button
              onClick={() => document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" })}
              className="font-display text-xl font-bold text-muted-gold tracking-widest hover:text-brass transition-colors"
            >
              {"<SW />"}
            </button>
            <p className="mt-2 text-sm text-light-gray font-mono">
              Java Full Stack Developer
            </p>
          </motion.div>

          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-6"
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-light-gray hover:text-muted-gold transition-colors"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center md:text-right"
          >
            <p className="text-sm text-light-gray font-body flex items-center gap-1">
              &copy; {new Date().getFullYear()} Built with
              <FiHeart className="text-crimson inline-block" size={14} />
              by {personalInfo.name}
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
