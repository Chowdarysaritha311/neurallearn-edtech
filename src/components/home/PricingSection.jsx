import { motion } from 'framer-motion'
import { Check, Zap, Star, Crown } from 'lucide-react'
import Reveal from '../ui/Reveal'

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: '₹499',
    period: '/month',
    desc: 'Perfect to explore Lrnx Academy',
    color: 'border-slate-200',
    btnClass: 'btn-secondary',
    features: [
      '5 Courses Access',
      'AI Study Planner (Basic)',
      'Recorded Classes Only',
      '10 Doubt Credits/month',
      'Progress Tracking',
      'Community Forum',
    ],
    notIncluded: ['Live Classes', 'Parent Dashboard', 'Exam Predictor'],
    popular: false,
  },
  {
    name: 'Pro Learner',
    icon: Star,
    price: '₹1,499',
    period: '/month',
    desc: 'The ultimate exam-cracking toolkit',
    color: 'border-primary',
    btnClass: 'btn-primary',
    features: [
      'Unlimited Courses',
      'Full AI Suite',
      'Live + Recorded Classes',
      'Unlimited Doubt Solving',
      'Smart Exam Predictor',
      'Parent Analytics Dashboard',
      'Daily Challenges + Gamification',
      'Personalized Learning Path',
      'Priority Support',
    ],
    notIncluded: [],
    popular: true,
  },
  {
    name: 'Elite',
    icon: Crown,
    price: '₹3,999',
    period: '/month',
    desc: 'Mentored path to top colleges',
    color: 'border-secondary',
    btnClass: 'btn-secondary',
    features: [
      'Everything in Pro',
      '1-on-1 Mentorship Sessions',
      'Dedicated Academic Coach',
      'Mock Test Series',
      'College Counseling',
      'Interview Prep',
      'Alumni Network Access',
      'Scholarship Guidance',
    ],
    notIncluded: [],
    popular: false,
  },
]

export default function PricingSection() {
  return (
    <section id="pricing" className="section-pad bg-slate-50">
      <Reveal>
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">
            Simple Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-4">
            Invest in Your
            <span className="gradient-text"> Future</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">No hidden fees. Cancel anytime. Risk-free 7-day trial on all plans.</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <motion.div
              whileHover={plan.popular ? { scale: 1.03 } : { y: -4 }}
              transition={{ type: 'spring', stiffness: 260 }}
              className={`relative rounded-3xl border-2 ${plan.color} bg-white p-7 flex flex-col h-full ${plan.popular ? 'shadow-2xl shadow-primary/20' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                  🔥 Most Popular
                </div>
              )}

              <div className="mb-6">
                <div className={`w-10 h-10 rounded-2xl ${plan.popular ? 'bg-primary' : 'bg-slate-100'} flex items-center justify-center mb-4`}>
                  <plan.icon className={`w-5 h-5 ${plan.popular ? 'text-white' : 'text-slate-600'}`} />
                </div>
                <h3 className="font-display font-bold text-slate-900 text-xl">{plan.name}</h3>
                <p className="text-slate-500 text-xs mt-1">{plan.desc}</p>
                <div className="mt-4 flex items-end gap-1">
                  <span className="text-4xl font-display font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-400 text-sm mb-1">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <motion.button
                whileTap={{ scale: 0.96 }}
                className={`w-full py-3 rounded-2xl font-semibold text-sm ${plan.btnClass} transition-all duration-300`}
              >
                {plan.popular ? '🚀 Start Free Trial' : 'Get Started'}
              </motion.button>
            </motion.div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <p className="text-center text-slate-400 text-xs mt-8">
          💳 All major cards accepted · UPI · EMI available · ₹0 setup fee
        </p>
      </Reveal>
    </section>
  )
}
