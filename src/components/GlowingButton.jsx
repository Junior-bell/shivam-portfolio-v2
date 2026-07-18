import { motion } from "framer-motion"
import { useReducedMotion } from "../hooks/useReducedMotion"

export default function GlowingButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  ...props
}) {
  const reducedMotion = useReducedMotion()

  const baseStyles =
    "relative inline-flex items-center gap-2 px-8 py-3 font-mono text-sm tracking-wider uppercase transition-all duration-300 overflow-hidden group"

  const variants = {
    primary:
      "bg-muted-gold text-deep-black font-semibold hover:bg-brass glow-gold-hover",
    outline:
      "border border-muted-gold/50 text-muted-gold hover:bg-muted-gold/10 hover:border-muted-gold",
    ghost: "text-light-gray hover:text-muted-gold",
  }

  const content = (
    <motion.span
      className={`${baseStyles} ${variants[variant]} ${className}`}
      whileHover={reducedMotion ? {} : { scale: 1.02 }}
      whileTap={reducedMotion ? {} : { scale: 0.98 }}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === "primary" && (
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      )}
    </motion.span>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    )
  }

  return <button onClick={onClick}>{content}</button>
}
