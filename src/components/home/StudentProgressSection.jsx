import { motion } from 'framer-motion'
import { TrendingUp, Target, Brain, BarChart3 } from 'lucide-react'
import Reveal from '../ui/Reveal'

const students = [
  { name: 'Aditya K.', subject: 'Physics', before: 42, after: 91, rank: 'AIR 247', color: 'from-primary to-secondary' },
  { name: 'Prisha A.', subject: 'Biology', before: 55, after: 96, rank: '710/720', color: 'from-green-500 to-teal-500' },
  { name: 'Rahul S.', subject: 'Maths', before: 61, after: 94, rank: '99.4%ile', color: 'from-amber-500 to-orange-500' },
  { name: 'Neha P.', subject: 'Chemistry', before: 48, after: 88, rank: '98.6%', color: 'from-rose-500 to-pink-500' },
]

const aiFeatures = [
  { icon: Brain, title: 'AI Homework Solver', desc: 'Upload any question — get step-by-step solutions instantly.', color: 'bg-primary' },
  { icon: Target, title: 'AI Study Planner', desc: 'Daily AI-curated schedule based on your exam date & weak zones.', color: 'bg-secondary' },
  { icon: TrendingUp, title: 'Smart Revision', desc: 'Spaced repetition algorithm ensures you never forget a concept.', color: 'bg-accent' },
  { icon: BarChart3, title: 'Performance Tracking', desc: 'Visual dashboards showing your growth week over week.', color: 'bg-green-500' },
]

export default function StudentProgressSection() {
  return (
    <section className="section-pad bg-white">
      <Reveal>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">Real Growth</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-3">
            Watch Students <span className="gradient-text">Transform</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">Our AI tracks every concept mastered and fills every gap in real time.</p>
        </div>
      </Reveal>

      {/* Progress bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
        {students.map((s, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white font-bold text-sm`}>{s.name[0]}</div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{s.name}</p>
                    <p className="text-slate-500 text-xs">{s.subject}</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded-full">{s.rank}</span>
              </div>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1"><span>Before Lrnx</span><span>{s.before}%</span></div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.before}%` }} viewport={{ once: true }} transition={{ duration: 1 }}
                      className="h-full rounded-full bg-slate-400" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1"><span>After Lrnx</span><span>{s.after}%</span></div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.after}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 }}
                      className={`h-full rounded-full bg-gradient-to-r ${s.color}`} />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* AI Features grid */}
      <Reveal>
        <h3 className="text-2xl font-display font-bold text-slate-900 text-center mb-8">
          Powered by <span className="gradient-text">AI Learning Features</span>
        </h3>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {aiFeatures.map((feat, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -5, scale: 1.02 }}
              className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-xl transition-all"
            >
              <div className={`w-11 h-11 ${feat.color} rounded-2xl flex items-center justify-center mb-3 shadow-lg`}>
                <feat.icon className="w-5 h-5 text-white" />
              </div>
              <h4 className="font-display font-bold text-slate-900 mb-1">{feat.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
