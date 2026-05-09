import { motion } from 'framer-motion'
import { Radio, Users, Clock, Play, Zap } from 'lucide-react'
import Reveal from '../ui/Reveal'

const liveSessions = [
  { subject: 'Physics', topic: 'Laws of Motion & Friction', tutor: 'Dr. Aryan Mehta', viewers: '8,240', time: 'Live Now', color: 'from-primary to-secondary', urgent: true },
  { subject: 'Chemistry', topic: 'Organic Reactions — Mechanism', tutor: 'Priya Sharma', viewers: '5,120', time: 'Starting in 10 min', color: 'from-green-500 to-teal-500', urgent: false },
  { subject: 'Mathematics', topic: 'Integral Calculus — Part 3', tutor: 'Rohan Kapoor', viewers: '6,880', time: 'Live Now', color: 'from-amber-500 to-orange-500', urgent: true },
  { subject: 'Biology', topic: 'Human Digestive System', tutor: 'Sneha Gupta', viewers: '3,990', time: 'Starting in 25 min', color: 'from-rose-500 to-pink-500', urgent: false },
]

export default function LiveClassesSection() {
  return (
    <section className="section-pad bg-slate-950">
      <Reveal>
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-widest bg-red-400/10 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" /> Live Right Now
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4 mb-3">
            Join a <span className="gradient-text">Live Class</span> Now
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto">Interactive live sessions with India's top tutors. Ask questions. Get answers. Learn live.</p>
        </div>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {liveSessions.map((session, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 260 }}
              className="glass-dark rounded-3xl border border-white/10 overflow-hidden cursor-pointer group"
            >
              <div className={`bg-gradient-to-br ${session.color} p-5 relative`}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white text-xs font-bold bg-white/20 px-3 py-1 rounded-full">{session.subject}</span>
                  {session.urgent && (
                    <span className="flex items-center gap-1 text-white text-xs font-bold">
                      <Radio className="w-3 h-3 animate-pulse" /> LIVE
                    </span>
                  )}
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mb-3">
                  <Play className="w-6 h-6 text-white ml-1" />
                </div>
                <h3 className="text-white font-display font-bold text-base leading-snug">{session.topic}</h3>
              </div>
              <div className="p-4">
                <p className="text-slate-300 text-sm font-medium mb-3">{session.tutor}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {session.viewers} watching</span>
                  <span className={`flex items-center gap-1 font-semibold ${session.urgent ? 'text-red-400' : 'text-amber-400'}`}>
                    <Clock className="w-3 h-3" /> {session.time}
                  </span>
                </div>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  className="w-full mt-3 py-2 rounded-xl bg-white/10 hover:bg-primary/30 border border-white/10 text-white text-xs font-bold transition-all flex items-center justify-center gap-1"
                >
                  <Zap className="w-3 h-3" /> Join Now
                </motion.button>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
