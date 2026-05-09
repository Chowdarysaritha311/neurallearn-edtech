import { motion } from 'framer-motion'
import { ArrowRight, Atom, FlaskConical, Calculator, Code, Bot, Trophy, BookOpen, Globe } from 'lucide-react'
import Reveal from '../ui/Reveal'
import { Link } from 'react-router-dom'

const categories = [
  { icon: Atom, label: 'JEE Prep', desc: 'Main + Advanced', students: '480K+', tag: 'Most Popular', color: 'bg-primary', textColor: 'text-primary', borderColor: 'border-primary/30', bg: 'bg-primary/5' },
  { icon: FlaskConical, label: 'NEET Prep', desc: 'UG + PG', students: '360K+', tag: 'Top Rated', color: 'bg-green-500', textColor: 'text-green-600', borderColor: 'border-green-200', bg: 'bg-green-50' },
  { icon: BookOpen, label: 'CBSE', desc: 'Class 6-12', students: '520K+', tag: 'New Batch', color: 'bg-amber-500', textColor: 'text-amber-600', borderColor: 'border-amber-200', bg: 'bg-amber-50' },
  { icon: Globe, label: 'ICSE', desc: 'Class 6-10', students: '210K+', tag: '', color: 'bg-accent', textColor: 'text-cyan-600', borderColor: 'border-cyan-200', bg: 'bg-cyan-50' },
  { icon: Code, label: 'Coding for Kids', desc: 'Age 8-16', students: '95K+', tag: 'Trending', color: 'bg-secondary', textColor: 'text-violet-600', borderColor: 'border-violet-200', bg: 'bg-violet-50' },
  { icon: Bot, label: 'AI & Robotics', desc: 'Beginner → Pro', students: '62K+', tag: 'New', color: 'bg-rose-500', textColor: 'text-rose-600', borderColor: 'border-rose-200', bg: 'bg-rose-50' },
  { icon: Trophy, label: 'Olympiad Prep', desc: 'IMO, NSO, SOF', students: '140K+', tag: '', color: 'bg-orange-500', textColor: 'text-orange-600', borderColor: 'border-orange-200', bg: 'bg-orange-50' },
  { icon: Calculator, label: 'Foundation', desc: 'Class 8-10', students: '298K+', tag: '', color: 'bg-teal-500', textColor: 'text-teal-600', borderColor: 'border-teal-200', bg: 'bg-teal-50' },
]

export default function CategoriesSection() {
  return (
    <section className="section-pad bg-slate-50">
      <Reveal>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-secondary/10 px-3 py-1.5 rounded-full">
            All Categories
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-4">
            Every Exam. Every Class.
            <span className="gradient-text"> One Platform.</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">From Class 6 to JEE Advanced — we've got every student covered with expertly crafted curricula.</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <Reveal key={i} delay={i * 0.07}>
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 280 }}
              className={`relative rounded-3xl border ${cat.borderColor} ${cat.bg} p-5 cursor-pointer group overflow-hidden`}
            >
              {cat.tag && (
                <span className="absolute top-3 right-3 text-xs font-bold text-white px-2 py-0.5 rounded-full" style={{ background: cat.color.replace('bg-', '') === cat.color ? '#5B5FEF' : undefined, backgroundColor: cat.color === 'bg-primary' ? '#5B5FEF' : cat.color === 'bg-green-500' ? '#22c55e' : cat.color === 'bg-amber-500' ? '#f59e0b' : cat.color === 'bg-secondary' ? '#7C3AED' : cat.color === 'bg-rose-500' ? '#f43f5e' : '#5B5FEF' }}>
                  {cat.tag}
                </span>
              )}
              <div className={`w-11 h-11 ${cat.color} rounded-2xl flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-base mb-0.5">{cat.label}</h3>
              <p className="text-slate-500 text-xs mb-2">{cat.desc}</p>
              <p className={`text-xs font-bold ${cat.textColor}`}>{cat.students} students</p>
              <div className={`mt-3 flex items-center gap-1 text-xs font-semibold ${cat.textColor} opacity-0 group-hover:opacity-100 transition-opacity duration-200`}>
                Explore <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="text-center mt-10">
          <Link to="/course">
            <button className="btn-primary text-sm inline-flex items-center gap-2">
              Browse All Courses <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </Reveal>
    </section>
  )
}
