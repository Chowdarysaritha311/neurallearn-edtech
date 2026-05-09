import { motion } from 'framer-motion'
import { Star, Quote, ThumbsUp } from 'lucide-react'
import Reveal from '../ui/Reveal'

const testimonials = [
  {
    name: 'Aditya Kumar',
    role: 'IIT Delhi — CSE 2026',
    text: 'Lrnx Academy\'s AI Study Plan completely changed how I prepared. The Smart Exam Predictor nailed 7 out of 10 topics in JEE Advanced. Couldn\'t have made it without this platform.',
    rating: 5,
    rank: 'AIR 247',
    big: true,
    color: 'from-primary/10 to-secondary/10',
  },
  {
    name: 'Prisha Agarwal',
    role: 'NEET 2026 — 710/720',
    text: 'The live doubt-solving sessions are incredible. Every concept became crystal clear.',
    rating: 5,
    rank: 'AIR 312',
    big: false,
    color: 'from-green-50 to-emerald-50',
  },
  {
    name: 'Rahul Singhania',
    role: 'JEE Main — 99.4 percentile',
    text: 'The AI homework solver explains solutions step by step. I actually understood WHY, not just how.',
    rating: 5,
    rank: '99.4%ile',
    big: false,
    color: 'from-amber-50 to-orange-50',
  },
  {
    name: 'Neha Pandey',
    role: 'Class 10 CBSE — 98.6%',
    text: 'Gamified learning kept me motivated through the toughest chapters. The leaderboard made me push harder every day.',
    rating: 5,
    rank: '98.6%',
    big: false,
    color: 'from-violet-50 to-purple-50',
  },
  {
    name: 'Sanjay Mehta',
    role: 'Parent of IIT Qualifier',
    text: 'The Parent Analytics Dashboard gave me complete peace of mind. I could see exactly what my daughter was studying and her progress in real time. Worth every rupee.',
    rating: 5,
    rank: 'Parent',
    big: true,
    color: 'from-accent/10 to-cyan-50',
  },
]

const appRatings = [
  { store: 'App Store', rating: '4.9', reviews: '82K' },
  { store: 'Play Store', rating: '4.8', reviews: '1.4L' },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-pad bg-white">
      <Reveal>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest bg-secondary/10 px-3 py-1.5 rounded-full">
            Student Love
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-4">
            Real Students. Real Results.
            <span className="gradient-text"> Real Success.</span>
          </h2>
          <div className="flex justify-center gap-6 mt-6">
            {appRatings.map((r) => (
              <div key={r.store} className="flex items-center gap-2 px-5 py-2.5 rounded-2xl border border-slate-200 bg-slate-50">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-slate-900 text-sm">{r.rating}</span>
                <span className="text-slate-400 text-xs">{r.store} · {r.reviews} reviews</span>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 0.08}>
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 260 }}
              className={`bg-gradient-to-br ${t.color} rounded-3xl border border-slate-200 p-6 ${t.big ? 'md:col-span-2' : ''} h-full`}
            >
              <Quote className="w-7 h-7 text-primary/30 mb-3" />
              <p className="text-slate-700 leading-relaxed mb-5 font-medium">{t.text}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex justify-end mb-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{t.rank}</span>
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
