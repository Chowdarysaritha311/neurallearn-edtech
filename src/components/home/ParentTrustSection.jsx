import { motion } from 'framer-motion'
import { Shield, Star, Heart, TrendingUp, Award, Clock } from 'lucide-react'
import Reveal from '../ui/Reveal'
import AnimatedCounter from '../ui/AnimatedCounter'

const badges = [
  { icon: Shield, label: 'Safe & Secure', desc: 'COPPA compliant, ad-free platform', color: 'text-primary', bg: 'bg-primary/10' },
  { icon: Star, label: '4.9★ Parent Rating', desc: '92,000+ parent reviews on Play Store', color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { icon: Heart, label: 'Parent Dashboard', desc: 'Full visibility into your child\'s progress', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { icon: TrendingUp, label: 'Proven Results', desc: '89% of students improve within 30 days', color: 'text-green-500', bg: 'bg-green-500/10' },
  { icon: Award, label: 'IIT/NEET Alumni', desc: 'All tutors are verified top-college graduates', color: 'text-secondary', bg: 'bg-secondary/10' },
  { icon: Clock, label: 'Flexible Timings', desc: 'Morning, afternoon, evening batches', color: 'text-accent', bg: 'bg-accent/10' },
]

const outcomes = [
  { value: 89, suffix: '%', label: 'Students show improvement within 30 days' },
  { value: 42000, suffix: '+', label: 'IIT & NEET qualifiers from Lrnx Academy' },
  { value: 98, suffix: '%', label: 'Parent satisfaction score' },
  { value: 4, suffix: 'x', label: 'Faster concept clarity vs. offline tuition' },
]

export default function ParentTrustSection() {
  return (
    <section className="section-pad bg-gradient-to-br from-slate-50 to-white">
      <Reveal>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-rose-500 uppercase tracking-widest bg-rose-500/10 px-3 py-1.5 rounded-full">Parent Trust</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-3">
            Parents <span className="gradient-text">Love Us</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">We don't just teach students — we give parents complete peace of mind.</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-14">
        {badges.map((badge, i) => (
          <Reveal key={i} delay={i * 0.07}>
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white rounded-2xl border border-slate-100 p-5 hover:shadow-lg transition-all"
            >
              <div className={`w-10 h-10 ${badge.bg} rounded-xl flex items-center justify-center mb-3`}>
                <badge.icon className={`w-5 h-5 ${badge.color}`} />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-sm mb-1">{badge.label}</h3>
              <p className="text-slate-500 text-xs leading-relaxed">{badge.desc}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gradient-to-r from-primary to-secondary rounded-3xl p-8">
        {outcomes.map((o, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <div className="text-center">
              <p className="text-4xl font-display font-bold text-white mb-1">
                <AnimatedCounter end={o.value} suffix={o.suffix} />
              </p>
              <p className="text-white/70 text-xs leading-relaxed">{o.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
