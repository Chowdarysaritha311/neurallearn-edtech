import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'

const classes = [
  { label: 'Class 1', color: 'from-pink-400 to-rose-400', emoji: '🌟' },
  { label: 'Class 2', color: 'from-orange-400 to-amber-400', emoji: '🎨' },
  { label: 'Class 3', color: 'from-yellow-400 to-lime-400', emoji: '🚀' },
  { label: 'Class 4', color: 'from-green-400 to-emerald-400', emoji: '🌿' },
  { label: 'Class 5', color: 'from-teal-400 to-cyan-400', emoji: '🌊' },
  { label: 'Class 6', color: 'from-cyan-400 to-blue-400', emoji: '🔬' },
  { label: 'Class 7', color: 'from-blue-400 to-indigo-400', emoji: '🧪' },
  { label: 'Class 8', color: 'from-indigo-400 to-violet-400', emoji: '⚡' },
  { label: 'Class 9', color: 'from-violet-400 to-purple-400', emoji: '🧠' },
  { label: 'Class 10', color: 'from-purple-400 to-fuchsia-400', emoji: '🏆' },
  { label: 'Class 11', color: 'from-fuchsia-400 to-pink-400', emoji: '🎯' },
  { label: 'Class 12', color: 'from-primary to-secondary', emoji: '🎓' },
]

export default function ChooseClassSection() {
  return (
    <section className="section-pad bg-white">
      <Reveal>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3 py-1.5 rounded-full">All Classes</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-3">
            Choose Your <span className="gradient-text">Class</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">From Class 1 to Class 12 — expertly crafted curricula for every level.</p>
        </div>
      </Reveal>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {classes.map((cls, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <motion.div
              whileHover={{ y: -6, scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="cursor-pointer group"
            >
              <div className={`bg-gradient-to-br ${cls.color} rounded-2xl p-4 flex flex-col items-center justify-center aspect-square shadow-lg group-hover:shadow-xl transition-shadow`}>
                <span className="text-2xl mb-1">{cls.emoji}</span>
                <span className="text-white font-display font-bold text-sm">{cls.label}</span>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
