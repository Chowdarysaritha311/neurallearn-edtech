import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, Shield, Clock, Users } from 'lucide-react'
import Reveal from '../ui/Reveal'

export default function CTASection() {
  return (
    <section className="py-16 px-4 md:px-8 bg-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-secondary/20 blur-3xl" />
      </div>
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-white/20">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            3,200 students enrolled this hour
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
            Your Dream College<br /><span className="gradient-text">Starts at Lrnx.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">Join 2 million students who are already learning smarter. Start free — upgrade when you're ready.</p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
              className="btn-primary text-base px-8 py-4 flex items-center gap-2 justify-center shadow-2xl shadow-primary/30">
              <Sparkles className="w-5 h-5" /> Start Free — No Card Needed <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button whileHover={{ scale: 1.04 }}
              className="px-8 py-4 rounded-2xl border-2 border-white/20 text-white font-semibold hover:bg-white/10 transition-all text-base">
              Talk to Counsellor
            </motion.button>
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
            {[{ icon: Shield, text: '30-day money back' }, { icon: Clock, text: '7-day free trial' }, { icon: Users, text: 'No lock-in contract' }].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2"><Icon className="w-4 h-4 text-slate-400" />{text}</div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
