import { Zap, Twitter, Instagram, Youtube, Linkedin, ArrowRight, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

const footerLinks = {
  Platform: ['AI Tutor', 'Live Classes', 'Practice Tests', 'Doubt Solving', 'Study Planner'],
  Courses: ['JEE Prep', 'NEET Prep', 'CBSE', 'ICSE', 'Olympiad', 'Coding for Kids'],
  Company: ['About Us', 'Careers', 'Blog', 'Press', 'Partners'],
  Support: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Refund Policy'],
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-display font-bold text-2xl mb-1">Stay ahead of the curve.</p>
            <p className="text-slate-400 text-sm">Weekly study tips, exam strategies & AI learning hacks.</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <div className="flex items-center flex-1 md:w-72 bg-slate-900 border border-slate-700 rounded-2xl px-4 gap-2">
              <Mail className="w-4 h-4 text-slate-500 flex-shrink-0" />
              <input type="email" placeholder="your@email.com" className="bg-transparent text-white text-sm py-3 outline-none flex-1 placeholder-slate-600" />
            </div>
            <button className="btn-primary text-sm flex items-center gap-2 whitespace-nowrap">Subscribe <ArrowRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-xl text-white">Lrnx<span className="text-primary"> Academy</span></span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-6">India's next-generation AI-powered learning platform. Helping 2M+ students achieve their dreams with personalised education.</p>
            <div className="flex gap-3">
              {[Twitter, Instagram, Youtube, Linkedin].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-primary flex items-center justify-center transition-colors duration-200">
                  <Icon className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-white font-semibold text-sm mb-4">{heading}</p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}><a href="#" className="text-sm text-slate-500 hover:text-primary transition-colors duration-200">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">© 2026 Lrnx Academy Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <a key={item} href="#" className="text-slate-600 text-sm hover:text-primary transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
