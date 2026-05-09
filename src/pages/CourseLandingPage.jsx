import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Zap, Star, Users, Clock, Play, Check, Award, ArrowRight, BookOpen,
  ChevronDown, ChevronUp, Flame, Shield, Trophy, Brain, Target,
  Calendar, Bell, Lock, Sparkles, TrendingUp, Video
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import CountdownTimer from '../components/landing/CountdownTimer'
import Reveal from '../components/ui/Reveal'
import AnimatedCounter from '../components/ui/AnimatedCounter'

// Urgency target date (3 days from now)
const TARGET = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)

const curriculum = [
  { week: 'Week 1', title: 'Concept Foundation', topics: ['Core theory mastery', 'Visualization techniques', 'Problem-solving frameworks', 'Quick formula sheets'], done: true },
  { week: 'Week 2', title: 'Application Layer', topics: ['JEE-level solved examples', 'Pattern recognition drills', 'Speed calculation tricks', '200+ practice problems'], done: true },
  { week: 'Week 3', title: 'Advanced Problem Solving', topics: ['Previous year papers', 'Multi-concept problems', 'Error analysis sessions', 'Weak-area targeting'], done: false },
  { week: 'Week 4', title: 'Exam Simulation', topics: ['3 Full mock tests', 'Time management practice', 'Stress-test revision', 'Final doubt clearing'], done: false },
]

const mentors = [
  { name: 'Dr. Aryan Mehta', sub: 'Physics', college: 'IIT Bombay', exp: '12y', rating: 4.97, color: 'from-primary to-secondary' },
  { name: 'Priya Sharma', sub: 'Chemistry', college: 'AIIMS Delhi', exp: '9y', rating: 4.95, color: 'from-green-500 to-teal-500' },
  { name: 'Rohan Kapoor', sub: 'Mathematics', college: 'IIT KGP', exp: '11y', rating: 4.98, color: 'from-amber-500 to-orange-500' },
]

const includes = [
  { icon: Video, text: '80+ HD Video Lectures' },
  { icon: BookOpen, text: '500+ Practice Problems' },
  { icon: Brain, text: 'AI Doubt Solver' },
  { icon: Clock, text: 'Lifetime Access' },
  { icon: Award, text: 'Certificate of Completion' },
  { icon: Users, text: 'Private Student Community' },
  { icon: Calendar, text: '4 Live Sessions/Week' },
  { icon: Target, text: '4 Full Mock Tests' },
]

const testimonials = [
  { name: 'Aditya Kumar', rank: 'AIR 247 JEE Advanced', text: 'Scored 94 in Physics after this course. The AI revision planner is unreal.', rating: 5 },
  { name: 'Prisha Agarwal', rank: 'NEET 710/720', text: 'Went from 60% to 92% in 6 weeks. Dr. Mehta explains like no one else.', rating: 5 },
  { name: 'Rahul Singhania', rank: '99.4%ile JEE Main', text: 'The mock tests were harder than the actual exam. Perfect preparation.', rating: 5 },
]

const faqs = [
  { q: 'Is this course suitable for both JEE and NEET students?', a: 'Yes! The Concept Booster covers Physics, Chemistry, and Math/Biology fundamentals that are tested in both JEE and NEET. Batch-specific tracks are included.' },
  { q: 'What happens if I miss a live session?', a: 'Every live session is recorded and available within 2 hours. You\'ll never miss content, and you can watch at 1x, 1.25x, or 1.5x speed.' },
  { q: 'How many seats are left in this batch?', a: 'We cap each batch at 500 students to ensure personalized attention. As of today, fewer than 80 seats remain. We recommend enrolling immediately.' },
  { q: 'Will I get doubt resolution?', a: 'Absolutely. You get access to AI Doubt Solver 24/7 and 2 dedicated live doubt sessions per week with our faculty team.' },
]

export default function CourseLandingPage() {
  const [openFaq, setOpenFaq] = useState(null)
  const [seatsFilled] = useState(421)
  const totalSeats = 500

  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar />

      {/* Urgency Banner */}
      <div className="bg-gradient-to-r from-rose-600 to-primary text-white text-center py-2.5 px-4 text-sm font-semibold mt-16 flex items-center justify-center gap-3 flex-wrap">
        <Flame className="w-4 h-4 text-amber-300 flex-shrink-0" />
        <span>🔥 Early Bird Offer Ends In:</span>
        <CountdownTimer targetDate={TARGET} />
        <span>— Save ₹3,000 Today</span>
      </div>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white py-20 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="blob absolute top-10 left-10 w-80 h-80 rounded-full bg-primary/15 blur-3xl" />
          <div className="blob blob-delay-1 absolute bottom-10 right-10 w-72 h-72 rounded-full bg-secondary/15 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-6 text-sm text-primary-foreground"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-slate-300 text-xs font-semibold">🎯 New 2026 Batch — Limited 500 Seats</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-6xl font-display font-bold leading-tight mb-4"
          >
            Concept Booster Course
            <br />
            <span className="gradient-text">Physics · Chemistry · Math</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-2xl mb-8"
          >
            The most intensive 4-week AI-powered crash course for JEE/NEET aspirants. Clear concepts, master patterns, crush the exam.
          </motion.p>

          {/* Quick stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            {[
              { icon: Star, text: '4.9/5 Rating', sub: '(3,240 reviews)' },
              { icon: Users, text: '12,000+ Students', sub: 'Enrolled' },
              { icon: Clock, text: '4 Weeks', sub: 'Intensive' },
              { icon: Trophy, text: '89% Success Rate', sub: 'IIT/NEET Qualifiers' },
            ].map(({ icon: Icon, text, sub }, i) => (
              <div key={i} className="flex items-center gap-2 glass-dark rounded-2xl px-4 py-2.5 border border-white/10">
                <Icon className="w-4 h-4 text-accent flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-bold leading-none">{text}</p>
                  <p className="text-slate-500 text-xs">{sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Two-column layout: info + sticky card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: details */}
            <div className="lg:col-span-2">
              <Reveal>
                <div className="glass-dark rounded-3xl border border-white/10 p-6 mb-6">
                  <h3 className="font-display font-bold text-white mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-accent" /> What's Included
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    {includes.map(({ icon: Icon, text }, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-300">
                        <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-3.5 h-3.5 text-primary" />
                        </div>
                        {text}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Limited seats bar */}
              <Reveal>
                <div className="glass-dark rounded-3xl border border-rose-500/30 p-5 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-rose-400 animate-pulse" />
                      <span className="text-white text-sm font-bold">Seats Filling Fast!</span>
                    </div>
                    <span className="text-rose-400 text-xs font-bold">{totalSeats - seatsFilled} seats left</span>
                  </div>
                  <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(seatsFilled / totalSeats) * 100}%` }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-rose-500"
                    />
                  </div>
                  <p className="text-slate-500 text-xs mt-2">{seatsFilled} of {totalSeats} seats taken — batch closes automatically</p>
                </div>
              </Reveal>
            </div>

            {/* Right: Enroll Card */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-dark rounded-3xl border border-primary/30 p-6"
                >
                  <div className="mb-4">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-4xl font-display font-bold text-white">₹2,999</span>
                      <span className="text-slate-500 line-through text-xl">₹5,999</span>
                      <span className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded-lg">50% OFF</span>
                    </div>
                    <p className="text-slate-400 text-xs">⏱ Price increases in <CountdownTimer targetDate={TARGET} /></p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full btn-primary py-4 text-base mb-3 flex items-center justify-center gap-2 shadow-xl shadow-primary/30"
                  >
                    <Zap className="w-5 h-5" />
                    Enroll Now — Instant Access
                  </motion.button>
                  <button className="w-full py-3 rounded-2xl border border-white/20 text-white text-sm font-semibold hover:bg-white/5 transition-all mb-4">
                    Try 1 Free Class First
                  </button>

                  <div className="space-y-2">
                    {['30-day money-back guarantee', 'Lifetime access to all content', 'Certificate upon completion', 'Instant enrollment confirmation'].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-xs text-slate-400">
                        <Shield className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Timeline */}
      <section className="section-pad">
        <Reveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-3">
              Your <span className="gradient-text">4-Week Journey</span>
            </h2>
            <p className="text-slate-500">A structured path from fundamentals to exam-ready confidence.</p>
          </div>
        </Reveal>

        <div className="max-w-3xl mx-auto space-y-4">
          {curriculum.map((week, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ x: 4 }}
                className={`rounded-2xl border-2 ${week.done ? 'border-primary/20 bg-primary/5' : 'border-slate-200 bg-white'} p-5 flex gap-4`}
              >
                <div className={`w-12 h-12 rounded-2xl flex-shrink-0 flex items-center justify-center font-display font-bold text-sm ${week.done ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                  W{i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-xs font-semibold text-slate-400">{week.week}</p>
                      <h3 className="font-display font-bold text-slate-900">{week.title}</h3>
                    </div>
                    {week.done ? (
                      <span className="text-xs bg-primary/10 text-primary font-bold px-3 py-1 rounded-full">Available</span>
                    ) : (
                      <span className="text-xs bg-slate-100 text-slate-400 font-bold px-3 py-1 rounded-full flex items-center gap-1"><Lock className="w-3 h-3" /> Upcoming</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {week.topics.map((topic) => (
                      <span key={topic} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg">{topic}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mentor Cards */}
      <section className="section-pad bg-slate-50">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
              Meet Your <span className="gradient-text">Mentors</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {mentors.map((m, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="bg-white rounded-3xl border border-slate-200 p-6 text-center hover:shadow-xl transition-shadow"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-white font-display font-bold text-2xl mx-auto mb-3`}>
                  {m.name[0]}
                </div>
                <h3 className="font-display font-bold text-slate-900">{m.name}</h3>
                <p className="text-primary text-xs font-semibold">{m.sub} Expert</p>
                <p className="text-slate-400 text-xs mt-1">{m.college} · {m.exp} experience</p>
                <div className="flex items-center justify-center gap-1 mt-3">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span className="text-slate-800 font-bold text-sm">{m.rating}</span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Student Success Stories */}
      <section className="section-pad">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
              <span className="gradient-text">Results</span> That Speak
            </h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white rounded-3xl border border-slate-200 p-5 hover:shadow-xl transition-shadow"
              >
                <div className="flex mb-2">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-4 font-medium">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-sm">{t.name}</p>
                    <p className="text-primary text-xs font-semibold">{t.rank}</p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-slate-50">
        <Reveal>
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-slate-900">
              Common Questions
            </h2>
          </div>
        </Reveal>
        <div className="max-w-2xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <div className={`rounded-2xl border ${openFaq === i ? 'border-primary/30 bg-primary/5' : 'border-slate-200 bg-white'}`}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className={`font-semibold text-sm ${openFaq === i ? 'text-primary' : 'text-slate-900'}`}>{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 md:px-8 bg-gradient-to-r from-primary to-secondary text-white text-center">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Don't Miss Your Chance to Crack the Exam.
          </h2>
          <p className="text-white/80 mb-8 text-lg max-w-xl mx-auto">
            Only {totalSeats - seatsFilled} seats left. Price goes up when the timer hits zero.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="bg-white text-primary font-display font-bold text-lg px-10 py-4 rounded-2xl shadow-2xl hover:shadow-primary/30 transition-all inline-flex items-center gap-2"
          >
            <Zap className="w-5 h-5" />
            Enroll Now — ₹2,999 Only
            <ArrowRight className="w-5 h-5" />
          </motion.button>
          <p className="text-white/60 text-xs mt-4">30-day money back guarantee · Instant access</p>
        </Reveal>
      </section>

      {/* Sticky mobile enroll button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-xl border-t border-slate-200 z-50 md:hidden flex gap-3">
        <div className="flex-1">
          <p className="text-slate-900 font-bold">₹2,999 <span className="text-slate-400 line-through text-sm">₹5,999</span></p>
          <p className="text-xs text-rose-500 font-semibold">{totalSeats - seatsFilled} seats left</p>
        </div>
        <button className="btn-primary flex items-center gap-2 text-sm">
          <Zap className="w-4 h-4" /> Enroll Now
        </button>
      </div>

      <Footer />
    </div>
  )
}
