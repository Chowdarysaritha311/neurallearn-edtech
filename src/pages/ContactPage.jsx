import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Zap, MessageCircle } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Reveal from '../components/ui/Reveal'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar />

      <section className="relative bg-gradient-to-br from-slate-950 to-slate-900 pt-32 pb-16 px-4 md:px-8 text-center overflow-hidden">
        <div className="blob absolute top-10 left-10 w-72 h-72 rounded-full bg-primary/15 blur-3xl" />
        <div className="relative z-10 max-w-2xl mx-auto">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Get in <span className="gradient-text">Touch</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg">Our team is here to help you 7 days a week, 8AM–10PM.</motion.p>
        </div>
      </section>

      <section className="section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <Reveal>
            <div className="space-y-6">
              <h2 className="text-2xl font-display font-bold text-slate-900">We'd Love to Hear from You</h2>
              <p className="text-slate-500 leading-relaxed">Whether you have a question about courses, tutors, pricing, or anything else — our team is ready to answer all your questions.</p>
              {[
                { icon: Mail, label: 'Email', value: 'hello@lrnxacademy.com', color: 'bg-primary' },
                { icon: Phone, label: 'Phone', value: '+91 98765 43210', color: 'bg-green-500' },
                { icon: MapPin, label: 'HQ', value: 'Bengaluru, Karnataka, India', color: 'bg-amber-500' },
                { icon: MessageCircle, label: 'WhatsApp', value: '+91 98765 43210', color: 'bg-teal-500' },
              ].map((c, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-11 h-11 ${c.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <c.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs">{c.label}</p>
                    <p className="text-slate-900 font-semibold text-sm">{c.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.2}>
            <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xl">
              <h3 className="font-display font-bold text-slate-900 text-xl mb-6">Send us a message</h3>
              <div className="space-y-4">
                {[['Full Name', 'text', 'Your full name'], ['Email', 'email', 'your@email.com'], ['Phone', 'tel', '+91 XXXXX XXXXX']].map(([label, type, ph]) => (
                  <div key={label}>
                    <label className="text-xs font-semibold text-slate-600 mb-1.5 block">{label}</label>
                    <input type={type} placeholder={ph}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all" />
                  </div>
                ))}
                <div>
                  <label className="text-xs font-semibold text-slate-600 mb-1.5 block">Message</label>
                  <textarea rows={4} placeholder="How can we help you?"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all resize-none" />
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  className="w-full btn-primary py-3.5 flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send Message
                </motion.button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  )
}
