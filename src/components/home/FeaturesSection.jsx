import { motion } from 'framer-motion'
import Reveal from '../ui/Reveal'
import {
  Brain, Target, Route, Lightbulb, Video, Gamepad2,
  Swords, BarChart3, Calendar, Telescope,
} from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI Study Assistant',
    desc: 'Get instant answers and personalized explanations powered by advanced AI that understands your level.',
    color: 'from-primary to-secondary',
    glow: 'shadow-primary/20',
    size: 'col-span-2 row-span-2',
    big: true,
  },
  {
    icon: Target,
    title: 'Smart Progress Tracking',
    desc: 'Visual dashboards showing exactly where you stand and what to focus on.',
    color: 'from-green-500 to-emerald-500',
    glow: 'shadow-green-500/20',
    size: 'col-span-1',
  },
  {
    icon: Route,
    title: 'Personalized Learning Paths',
    desc: 'AI builds a unique curriculum just for you based on your goals.',
    color: 'from-accent to-cyan-400',
    glow: 'shadow-accent/20',
    size: 'col-span-1',
  },
  {
    icon: Lightbulb,
    title: 'AI Homework Solver',
    desc: 'Step-by-step solutions with concept reinforcement.',
    color: 'from-amber-500 to-orange-500',
    glow: 'shadow-amber-500/20',
    size: 'col-span-1',
  },
  {
    icon: Video,
    title: 'Live Doubt Solving',
    desc: 'Connect with expert teachers in real-time, 24/7.',
    color: 'from-red-500 to-pink-500',
    glow: 'shadow-red-500/20',
    size: 'col-span-1',
  },
  {
    icon: Gamepad2,
    title: 'Gamified Learning',
    desc: 'Earn XP, badges, and compete on leaderboards.',
    color: 'from-purple-500 to-violet-500',
    glow: 'shadow-purple-500/20',
    size: 'col-span-1',
  },
  {
    icon: Swords,
    title: 'Daily Practice Challenges',
    desc: 'Bite-sized daily tasks to keep your skills sharp.',
    color: 'from-secondary to-purple-400',
    glow: 'shadow-secondary/20',
    size: 'col-span-1',
  },
  {
    icon: BarChart3,
    title: 'Parent Analytics Dashboard',
    desc: 'Real-time visibility into your child\'s progress for parents.',
    color: 'from-teal-500 to-cyan-500',
    glow: 'shadow-teal-500/20',
    size: 'col-span-1',
  },
  {
    icon: Calendar,
    title: 'AI Revision Planner',
    desc: 'Spaced repetition scheduling that maximizes retention.',
    color: 'from-indigo-500 to-blue-500',
    glow: 'shadow-indigo-500/20',
    size: 'col-span-1',
  },
  {
    icon: Telescope,
    title: 'Smart Exam Predictor',
    desc: 'AI predicts likely topics and question patterns for your upcoming exams.',
    color: 'from-primary to-accent',
    glow: 'shadow-primary/20',
    size: 'col-span-2',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="section-pad">
      <Reveal>
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">
            Powered by AI
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-4">
            10 AI Features That Give You an
            <span className="gradient-text"> Unfair Advantage</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            From personalized tutoring to exam prediction — our AI suite is the most comprehensive learning toolkit ever built.
          </p>
        </div>
      </Reveal>

      {/* Bento Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {features.map((feat, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <motion.div
              whileHover={{ scale: 1.02, y: -4 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className={`relative rounded-3xl border border-slate-200 bg-white hover:shadow-2xl ${feat.glow} p-6 overflow-hidden cursor-pointer transition-shadow duration-300 ${feat.size} ${feat.big ? 'min-h-[280px]' : 'min-h-[160px]'}`}
            >
              {/* Gradient blob */}
              <div className={`absolute -top-6 -right-6 w-24 h-24 rounded-full bg-gradient-to-br ${feat.color} opacity-10 blur-xl`} />
              
              <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${feat.color} flex items-center justify-center mb-3 shadow-lg`}>
                <feat.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display font-bold text-slate-900 text-base mb-2">{feat.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{feat.desc}</p>

              {feat.big && (
                <div className="mt-6 flex items-center gap-2">
                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '82%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, delay: 0.3 }}
                      className={`h-full rounded-full bg-gradient-to-r ${feat.color}`}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700">82% avg score boost</span>
                </div>
              )}
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
