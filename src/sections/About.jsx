import { motion } from "framer-motion"
import SectionTitle from "../components/SectionTitle"
import StatCard from "../components/StatCard"
import { personalInfo } from "../data/portfolio"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function About() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 z-10"
      aria-label="About me"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle number="01" title="About Me" subtitle="A brief story about my journey and passion for technology." />

        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-start">
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 space-y-6"
          >
            {personalInfo.about.map((paragraph, i) => (
              <p
                key={i}
                className="text-light-gray font-body leading-relaxed text-lg"
              >
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap gap-4 pt-4">
              {[
                { label: "Email", value: personalInfo.email },
                { label: "Location", value: personalInfo.location },
                { label: "Phone", value: personalInfo.phone },
              ].map((info) => (
                <div
                  key={info.label}
                  className="px-4 py-2 bg-card-bg border border-muted-gold/10 rounded-lg"
                >
                  <span className="text-xs font-mono text-muted-gold block">
                    {info.label}
                  </span>
                  <span className="text-sm font-body text-off-white">
                    {info.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-muted-gold/20 via-brass/10 to-rust-orange/5 p-1">
                <div className="w-full h-full rounded-2xl bg-deep-black flex items-center justify-center overflow-hidden">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-muted-gold to-brass flex items-center justify-center">
                      <span className="font-display text-3xl font-bold text-deep-black">
                        SW
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-off-white">
                      {personalInfo.name}
                    </h3>
                    <p className="font-mono text-sm text-muted-gold mt-1">
                      {personalInfo.role}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="absolute -inset-4 bg-gradient-to-r from-muted-gold/10 to-transparent rounded-3xl -z-10 blur-xl"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>

        <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 bg-card-bg border border-muted-gold/10 rounded-2xl p-6 md:p-8">
          {personalInfo.stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
