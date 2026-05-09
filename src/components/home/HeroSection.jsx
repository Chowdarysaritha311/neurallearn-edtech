import { motion } from 'framer-motion'
import { Zap, Play, Star, Users, TrendingUp, ArrowRight, Sparkles, Brain, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import AnimatedCounter from '../ui/AnimatedCounter'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center pt-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="blob blob-delay-1 absolute top-20 left-10 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="blob blob-delay-2 absolute bottom-20 right-10 w-80 h-80 rounded-full bg-secondary/20 blur-3xl" />
        <div className="blob absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 glass-dark rounded-full px-4 py-2 mb-6 border border-primary/30">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs text-slate-300 font-medium">🔥 12,847 students joined this week</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6">
            India's #1<br /><span className="gradient-text">AI-Powered</span><br />Learning Hub
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl">
            Lrnx Academy's AI engine adapts to your unique learning style, predicts exam patterns, and builds a hyper-personalised path to your dream college.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-10">
            <Link to="/course">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="btn-primary text-base flex items-center gap-2 shadow-xl shadow-primary/30">
                <Sparkles className="w-5 h-5" /> Start Learning Free <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
            <Link to="/tutors">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}
                className="flex items-center gap-3 px-6 py-3 rounded-2xl border border-slate-700 text-white hover:border-primary/50 hover:bg-white/5 transition-all duration-300">
                <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center">
                  <Play className="w-4 h-4 text-white ml-0.5" />
                </div>
                Meet Tutors
              </motion.button>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="grid grid-cols-3 gap-6">
            {[
              { value: 2000000, suffix: '+', label: 'Active Students' },
              { value: 98, suffix: '%', label: 'Success Rate' },
              { value: 500, suffix: '+', label: 'Expert Tutors' },
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <p className="text-3xl font-display font-bold text-white">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating UI cards */}
        <div className="relative hidden lg:flex items-center justify-center h-[560px]">
          <motion.div animate={{ y: [0, -16, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-dark rounded-3xl p-6 w-72 absolute z-10 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <span className="text-white text-sm font-semibold">AI Study Plan</span>
              </div>
              <span className="text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">Live</span>
            </div>
            <p className="text-slate-400 text-xs mb-3">Today's Goal: Chapter 12 — Thermodynamics</p>
            <div className="space-y-2">
              {['Concepts', 'Solved Examples', 'Practice MCQs', 'Revision'].map((item, i) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="h-1.5 rounded-full flex-1 bg-slate-700">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${[100, 70, 40, 20][i]}%` }} />
                  </div>
                  <span className="text-xs text-slate-500 w-16 text-right">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-slate-500">Progress today</span>
              <span className="text-sm font-bold text-primary">67%</span>
            </div>
          </motion.div>

          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }}
            className="absolute top-8 right-0 glass-dark rounded-2xl px-4 py-3 border border-white/10 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            </div>
            <div>
              <p className="text-white text-xs font-bold">4.9/5 Rating</p>
              <p className="text-slate-500 text-xs">150K+ reviews</p>
            </div>
          </motion.div>

          <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
            className="absolute bottom-16 left-0 glass-dark rounded-2xl px-4 py-3 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-white text-xs font-bold">LIVE CLASS</span>
            </div>
            <p className="text-slate-400 text-xs">Physics — Electrostatics</p>
            <div className="flex -space-x-2 mt-2">
              {['#5B5FEF', '#7C3AED', '#06B6D4', '#f59e0b'].map((c, i) => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-slate-900" style={{ background: c }} />
              ))}
              <div className="w-6 h-6 rounded-full border-2 border-slate-900 bg-slate-700 flex items-center justify-center">
                <span className="text-xs text-slate-300">8k</span>
              </div>
            </div>
          </motion.div>

          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, delay: 2 }}
            className="absolute top-20 left-0 glass-dark rounded-2xl p-3 border border-white/10 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <div>
              <p className="text-white text-xs font-bold">Rank Improved!</p>
              <p className="text-green-400 text-xs">#847 → #312 this week</p>
            </div>
          </motion.div>

          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 7, repeat: Infinity, delay: 1.5 }}
            className="absolute bottom-24 right-0 glass-dark rounded-2xl p-3 border border-white/10 flex items-center gap-2">
            <Shield className="w-5 h-5 text-accent" />
            <div>
              <p className="text-white text-xs font-bold">IIT-JEE Ready</p>
              <p className="text-slate-500 text-xs">2026 Batch</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
