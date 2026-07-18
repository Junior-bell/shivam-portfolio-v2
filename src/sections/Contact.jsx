import { useState } from "react"
import { motion } from "framer-motion"
import {
  FiSend,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiDownload,
} from "react-icons/fi"
import SectionTitle from "../components/SectionTitle"
import GlowingButton from "../components/GlowingButton"
import { personalInfo } from "../data/portfolio"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const reducedMotion = useReducedMotion()

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const { name, email, message } = formData
    const mailto = `mailto:${personalInfo.email}?subject=Portfolio Contact - ${name}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    )}`
    window.location.href = mailto
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 5000)
  }

  const contactInfo = [
    { icon: FiMail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: FiMapPin, label: "Location", value: personalInfo.location },
    { icon: FiPhone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
  ]

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 z-10"
      aria-label="Contact"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          number="08"
          title="Contact"
          subtitle="Get in touch. Let's build something great together."
        />

        <div className="grid md:grid-cols-5 gap-8 md:gap-12">
          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 space-y-6"
          >
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted-gold/10 flex items-center justify-center shrink-0">
                    <info.icon className="text-muted-gold" size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted-gold tracking-wider uppercase">
                      {info.label}
                    </p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="text-sm text-off-white hover:text-muted-gold transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-sm text-off-white">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 pt-4">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card-bg border border-muted-gold/20 flex items-center justify-center text-light-gray hover:text-muted-gold hover:border-muted-gold/50 transition-all"
                aria-label="GitHub"
              >
                <FiGithub size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-card-bg border border-muted-gold/20 flex items-center justify-center text-light-gray hover:text-muted-gold hover:border-muted-gold/50 transition-all"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={18} />
              </a>
              <GlowingButton variant="outline" href={personalInfo.resume}>
                <FiDownload size={16} />
                Resume
              </GlowingButton>
            </div>
          </motion.div>

          <motion.div
            initial={reducedMotion ? {} : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-card-bg border border-muted-gold/10 rounded-2xl p-6 md:p-8 space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-mono text-light-gray mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-deep-black border border-muted-gold/20 rounded-lg text-sm font-body text-off-white placeholder-light-gray/30 focus:outline-none focus:border-muted-gold/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-mono text-light-gray mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-deep-black border border-muted-gold/20 rounded-lg text-sm font-body text-off-white placeholder-light-gray/30 focus:outline-none focus:border-muted-gold/50 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-mono text-light-gray mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-deep-black border border-muted-gold/20 rounded-lg text-sm font-body text-off-white placeholder-light-gray/30 focus:outline-none focus:border-muted-gold/50 transition-colors resize-none"
                  placeholder="Your message..."
                />
              </div>
              <GlowingButton variant="primary" type="submit">
                <FiSend size={16} />
                {submitted ? "Sent!" : "Send Message"}
              </GlowingButton>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
