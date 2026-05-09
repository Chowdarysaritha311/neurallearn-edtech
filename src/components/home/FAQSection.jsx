import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import Reveal from '../ui/Reveal'

const faqs = [
  {
    q: 'How is NeuralLearn different from other EdTech platforms?',
    a: 'NeuralLearn is built on a proprietary AI engine that truly personalizes your learning path. Unlike other platforms that offer the same content to every student, our system adapts in real-time to your strengths, weaknesses, learning pace, and exam schedule — giving you the most efficient path to your goal.',
  },
  {
    q: 'Can I try NeuralLearn before paying?',
    a: 'Absolutely! Every plan comes with a full 7-day free trial with access to all features. No credit card required to start. If you\'re not completely satisfied, we offer a 30-day money-back guarantee on paid plans.',
  },
  {
    q: 'Are the live classes truly live, or are they pre-recorded?',
    a: 'Our Live Classes are genuinely live — you can ask questions in real-time via chat, get instant responses from the teacher, participate in live polls, and access recordings within 2 hours of the session ending.',
  },
  {
    q: 'How does the AI Homework Solver work?',
    a: 'Simply upload a photo of your question or type it in. Our AI analyzes the problem, identifies the concept involved, and provides a step-by-step explanation tailored to your current level. It also links related concepts and suggests practice questions.',
  },
  {
    q: 'What devices can I use NeuralLearn on?',
    a: 'NeuralLearn works on all devices — iOS, Android, desktop browsers, and even has an offline mode on our app for downloaded content. Your progress syncs instantly across all devices.',
  },
  {
    q: 'Is there support for parents to track their child\'s progress?',
    a: 'Yes! Our Parent Analytics Dashboard gives you a complete view of your child\'s daily study hours, topics covered, test scores, doubts asked, and weekly improvement trends. You can also set study goals and receive weekly performance reports via email.',
  },
]

export default function FAQSection() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section-pad">
      <Reveal>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1.5 rounded-full">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mt-4 mb-4">
            Got Questions? <span className="gradient-text">We've Got Answers.</span>
          </h2>
        </div>
      </Reveal>

      <div className="max-w-3xl mx-auto space-y-3">
        {faqs.map((faq, i) => (
          <Reveal key={i} delay={i * 0.06}>
            <motion.div
              layout
              className={`rounded-2xl border ${open === i ? 'border-primary/30 bg-primary/5' : 'border-slate-200 bg-white'} overflow-hidden transition-colors duration-200`}
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className={`font-semibold text-sm ${open === i ? 'text-primary' : 'text-slate-900'}`}>
                  {faq.q}
                </span>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ml-4 ${open === i ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'} transition-colors`}>
                  {open === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
