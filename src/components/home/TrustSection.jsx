import Reveal from '../ui/Reveal'
import AnimatedCounter from '../ui/AnimatedCounter'
import { Award, Users, Star, Trophy, BookOpen, Zap } from 'lucide-react'

const stats = [
  { icon: Users, value: 2000000, suffix: '+', label: 'Active Students', color: 'text-primary', bg: 'bg-primary/10' },
  { icon: Star, value: 150000, suffix: '+', label: 'Five-Star Reviews', color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { icon: Trophy, value: 42000, suffix: '+', label: 'IIT/NEET Qualifiers', color: 'text-green-500', bg: 'bg-green-500/10' },
  { icon: BookOpen, value: 12000, suffix: '+', label: 'Course Hours', color: 'text-accent', bg: 'bg-accent/10' },
  { icon: Award, value: 98, suffix: '%', label: 'Parent Satisfaction', color: 'text-secondary', bg: 'bg-secondary/10' },
  { icon: Zap, value: 500, suffix: '+', label: 'Expert Educators', color: 'text-orange-500', bg: 'bg-orange-500/10' },
]

const logos = ['IIT Delhi', 'IIT Bombay', 'NIT Trichy', 'BITS Pilani', 'CBSE Board', 'NEET 2026']

export default function TrustSection() {
  return (
    <section className="py-16 px-4 md:px-8 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">
            Trusted by students preparing for
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
            {logos.map((logo, i) => (
              <div
                key={i}
                className="px-6 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 text-slate-500 font-display font-semibold text-sm hover:border-primary/40 hover:text-primary transition-all cursor-default"
              >
                {logo}
              </div>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((stat, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="text-center p-5 rounded-2xl border border-slate-100 hover:border-primary/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className={`text-2xl font-display font-bold ${stat.color}`}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs text-slate-500 mt-1 font-medium">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
