import { motion } from 'framer-motion'
import { Star, Users, Award, Play, BookOpen, Zap, Filter, Search } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Reveal from '../components/ui/Reveal'

const tutors = [
  { name: 'Dr. Aryan Mehta', subject: 'IIT JEE Maths Mentor', college: 'IIT Bombay — M.Tech (Mathematics)', exp: 12, students: 84000, rating: 4.97, reviews: 12800, color: 'from-primary to-secondary', specialty: ['Calculus', 'Algebra', 'Coordinate Geo'], tags: ['JEE Main', 'JEE Advanced'], available: true },
  { name: 'Priya Sharma', subject: 'NEET Biology Expert', college: 'AIIMS Delhi — MBBS, MD', exp: 9, students: 61000, rating: 4.95, reviews: 9400, color: 'from-green-500 to-teal-500', specialty: ['Human Physiology', 'Genetics', 'Ecology'], tags: ['NEET UG', 'NEET PG'], available: true },
  { name: 'Rohan Kapoor', subject: 'Physics Faculty', college: 'IIT Kharagpur — B.Tech Physics', exp: 11, students: 72000, rating: 4.98, reviews: 14200, color: 'from-amber-500 to-orange-500', specialty: ['Mechanics', 'Electrostatics', 'Optics'], tags: ['JEE Advanced', 'NEET'], available: false },
  { name: 'Sneha Gupta', subject: 'Coding Mentor', college: 'IIT Delhi — CSE', exp: 7, students: 38000, rating: 4.94, reviews: 7600, color: 'from-cyan-500 to-blue-500', specialty: ['Python', 'DSA', 'Web Dev'], tags: ['Coding', 'Olympiad'], available: true },
  { name: 'Vikram Nair', subject: 'Olympiad Coach', college: 'ISI Kolkata — M.Stat', exp: 14, students: 29000, rating: 4.96, reviews: 6800, color: 'from-violet-500 to-purple-500', specialty: ['IMO', 'NSO', 'IOQM'], tags: ['Olympiad', 'Foundation'], available: true },
  { name: 'Dr. Kavya Reddy', subject: 'AI & Robotics Mentor', college: 'IIT Hyderabad — PhD AI', exp: 6, students: 22000, rating: 4.93, reviews: 4900, color: 'from-rose-500 to-pink-500', specialty: ['AI/ML', 'Robotics', 'IoT'], tags: ['AI', 'Coding'], available: false },
  { name: 'Manish Tiwari', subject: 'Chemistry Expert', college: 'NIT Trichy — M.Sc Chemistry', exp: 10, students: 55000, rating: 4.92, reviews: 10200, color: 'from-teal-500 to-emerald-500', specialty: ['Organic Chem', 'Inorganic', 'Physical'], tags: ['JEE', 'NEET'], available: true },
  { name: 'Ananya Krishnan', subject: 'Foundation & CBSE', college: 'Delhi University — M.Ed', exp: 8, students: 91000, rating: 4.91, reviews: 18400, color: 'from-orange-500 to-red-500', specialty: ['Class 8-10', 'CBSE', 'Science & Maths'], tags: ['CBSE', 'ICSE', 'Foundation'], available: true },
]

export default function TutorsPage() {
  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pt-32 pb-16 px-4 md:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="blob absolute top-10 left-10 w-72 h-72 rounded-full bg-primary/15 blur-3xl" />
          <div className="blob blob-delay-1 absolute bottom-10 right-10 w-64 h-64 rounded-full bg-secondary/15 blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-primary/20 border border-primary/30 rounded-full px-4 py-2 mb-5">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-slate-300 text-xs font-semibold">500+ Verified Expert Tutors</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl md:text-6xl font-display font-bold text-white mb-4 leading-tight">
            Meet Your <span className="gradient-text">Dream Tutors</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg max-w-xl mx-auto mb-8">
            IIT/AIIMS alumni, subject matter experts & passionate educators — all in one place.
          </motion.p>

          {/* Search bar */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <div className="flex-1 flex items-center gap-2 bg-white/10 border border-white/20 rounded-2xl px-4 py-3 backdrop-blur">
              <Search className="w-4 h-4 text-slate-400" />
              <input placeholder="Search by subject, name, or exam..." className="bg-transparent text-white text-sm outline-none flex-1 placeholder-slate-500" />
            </div>
            <button className="flex items-center gap-2 px-5 py-3 bg-white/10 border border-white/20 rounded-2xl text-white text-sm font-semibold hover:bg-white/20 transition-all">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="bg-white border-b border-slate-100 py-5 px-4">
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8">
          {[['500+', 'Expert Tutors'], ['2M+', 'Students Taught'], ['4.9★', 'Average Rating'], ['89%', 'Success Rate']].map(([val, label]) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-display font-bold text-primary">{val}</p>
              <p className="text-slate-500 text-xs">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tutor cards grid */}
      <section className="section-pad">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tutors.map((t, i) => (
            <Reveal key={i} delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260 }}
                className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-shadow group"
              >
                {/* Card header gradient */}
                <div className={`bg-gradient-to-br ${t.color} p-5 relative`}>
                  <div className="flex items-start justify-between">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-display font-bold text-white shadow-lg">
                      {t.name[0]}
                    </div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${t.available ? 'bg-green-400/20 text-green-100' : 'bg-white/20 text-white/70'}`}>
                      {t.available ? '● Available' : '● Fully Booked'}
                    </span>
                  </div>
                  <h3 className="text-white font-display font-bold text-lg mt-3 leading-tight">{t.name}</h3>
                  <p className="text-white/80 text-xs">{t.subject}</p>
                </div>

                {/* Card body */}
                <div className="p-5">
                  <p className="text-slate-500 text-xs mb-3 leading-relaxed">{t.college}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {t.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-primary/10 text-primary font-semibold px-2 py-0.5 rounded-lg">{tag}</span>
                    ))}
                  </div>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {t.specialty.map((s) => (
                      <span key={s} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">{s}</span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                    <div className="bg-slate-50 rounded-xl p-2">
                      <p className="text-slate-900 font-bold text-sm">{t.exp}y</p>
                      <p className="text-slate-400 text-xs">Exp</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2">
                      <div className="flex items-center justify-center gap-0.5">
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                        <p className="text-slate-900 font-bold text-sm">{t.rating}</p>
                      </div>
                      <p className="text-slate-400 text-xs">Rating</p>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-2">
                      <p className="text-slate-900 font-bold text-sm">{(t.students / 1000).toFixed(0)}K</p>
                      <p className="text-slate-400 text-xs">Students</p>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2">
                    <motion.button whileTap={{ scale: 0.96 }}
                      className="flex-1 py-2.5 rounded-xl border border-primary text-primary text-xs font-bold hover:bg-primary/5 transition-all flex items-center justify-center gap-1">
                      <Play className="w-3 h-3" /> Book Demo
                    </motion.button>
                    <motion.button whileTap={{ scale: 0.96 }}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${t.available ? 'btn-primary' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
                      disabled={!t.available}>
                      {t.available ? 'Select Tutor' : 'Notify Me'}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 px-4 md:px-8 bg-gradient-to-r from-primary to-secondary text-white text-center">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">Can't find the right tutor?</h2>
          <p className="text-white/80 mb-6 max-w-md mx-auto">Tell us your goals and our counsellors will match you with the perfect tutor within 24 hours.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}
            className="bg-white text-primary font-bold px-8 py-3 rounded-2xl shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-2">
            <Zap className="w-4 h-4" /> Get Matched Free
          </motion.button>
        </Reveal>
      </section>

      <Footer />
    </div>
  )
}
