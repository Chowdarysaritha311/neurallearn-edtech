import { motion } from 'framer-motion'
import { Zap, Target, Heart, Globe, Award, Users } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Reveal from '../components/ui/Reveal'
import AnimatedCounter from '../components/ui/AnimatedCounter'

const values = [
  { icon: Target, title: 'Mission-Driven', desc: 'Making world-class education accessible to every student in India, regardless of geography or income.', color: 'bg-primary' },
  { icon: Heart, title: 'Student-First', desc: 'Every decision we make starts with one question: is this the best experience for our students?', color: 'bg-rose-500' },
  { icon: Globe, title: 'AI-Powered', desc: 'We use cutting-edge AI to personalise every student\'s journey — no two learning paths are alike.', color: 'bg-accent' },
  { icon: Award, title: 'Quality Obsessed', desc: 'Only the top 3% of tutor applicants pass our rigorous screening — your education deserves the best.', color: 'bg-amber-500' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar />

      <section className="relative bg-gradient-to-br from-slate-950 to-slate-900 pt-32 pb-20 px-4 md:px-8 text-center overflow-hidden">
        <div className="blob absolute top-10 left-20 w-72 h-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="blob blob-delay-1 absolute bottom-10 right-20 w-64 h-64 rounded-full bg-secondary/15 blur-3xl" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-5">
            <Zap className="w-4 h-4 text-accent" /><span className="text-slate-300 text-xs font-semibold">Our Story</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-5 leading-tight">
            We Exist to Make <span className="gradient-text">Great Education</span> Universal
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg leading-relaxed">
            Lrnx Academy was founded in 2022 by a group of IIT alumni who believed that the best education shouldn't be limited to those who can afford expensive coaching. Today, we serve 2 million+ students across India.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[{ v: 2000000, s: '+', l: 'Students' }, { v: 500, s: '+', l: 'Expert Tutors' }, { v: 42000, s: '+', l: 'IIT/NEET Qualifiers' }, { v: 98, s: '%', l: 'Satisfaction Rate' }].map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-4xl font-display font-bold text-primary"><AnimatedCounter end={s.v} suffix={s.s} /></p>
              <p className="text-slate-500 text-sm mt-1">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section-pad">
        <Reveal><h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 text-center mb-10">Our <span className="gradient-text">Core Values</span></h2></Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div whileHover={{ y: -5 }} className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-xl transition-all">
                <div className={`w-11 h-11 ${v.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                  <v.icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-display font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  )
}
