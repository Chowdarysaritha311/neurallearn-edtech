import { motion } from 'framer-motion'
import { Star, Users, Play, ArrowRight } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { Link } from 'react-router-dom'

const teachers = [
  { name: 'Dr. Aryan Mehta', subject: 'Physics & JEE Advanced', college: 'IIT Bombay — M.Tech', exp: '12 yrs', students: '84,000+', rating: 4.97, color: 'from-primary to-secondary', specialty: 'Mechanics Expert' },
  { name: 'Priya Sharma', subject: 'Chemistry — NEET', college: 'AIIMS Delhi — MBBS', exp: '9 yrs', students: '61,000+', rating: 4.95, color: 'from-green-500 to-teal-500', specialty: 'Organic Chemistry' },
  { name: 'Rohan Kapoor', subject: 'Mathematics — JEE', college: 'IIT Kharagpur — B.Tech', exp: '11 yrs', students: '72,000+', rating: 4.98, color: 'from-amber-500 to-orange-500', specialty: 'Calculus & Algebra' },
  { name: 'Sneha Gupta', subject: 'Biology — NEET', college: 'JIPMER — MD', exp: '8 yrs', students: '48,000+', rating: 4.93, color: 'from-rose-500 to-pink-500', specialty: 'Human Physiology' },
]

export default function TeachersSection() {
  return (
    <section id="teachers" className="section-pad bg-slate-950">
      <Reveal>
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3 py-1.5 rounded-full">Top Tutors</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-4 mb-4">
            Learn from the <span className="gradient-text">Best Minds</span> in India
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">Our tutors are IIT/AIIMS alumni and verified subject matter experts with decades of teaching experience.</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {teachers.map((t, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 260 }}
              className="glass-dark rounded-3xl p-6 border border-white/10 group cursor-pointer"
            >
              <div className="relative mb-4">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center text-3xl font-display font-bold text-white shadow-xl`}>{t.name[0]}</div>
                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">LIVE</div>
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-0.5">{t.name}</h3>
              <p className="text-xs text-slate-400 mb-1">{t.subject}</p>
              <p className="text-xs text-slate-500 mb-4">{t.college}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-lg font-medium">{t.specialty}</span>
                <span className="text-xs bg-white/10 text-slate-300 px-2 py-1 rounded-lg">{t.exp} Exp</span>
              </div>
              <div className="flex items-center gap-1.5 mb-2">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span className="text-white font-bold text-sm">{t.rating}</span>
              </div>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-4 h-4 text-slate-500" />
                <span className="text-slate-400 text-xs">{t.students} students</span>
              </div>
              <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-white/10 text-white text-xs font-semibold hover:bg-white/10 hover:border-primary/40 transition-all duration-200">
                <Play className="w-3.5 h-3.5 text-primary" /> Watch Free Class
              </button>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="text-center">
          <Link to="/tutors">
            <button className="inline-flex items-center gap-2 btn-primary text-sm">
              View All Tutors <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
