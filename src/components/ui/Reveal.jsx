import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

export function Reveal({ children, className, delay = 0, y = 24, id }) {
  return (
    <motion.div
      id={id}
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ type: 'tween', duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'opacity, transform', minHeight: 0 }}
    >
      {children}
    </motion.div>
  )
}
