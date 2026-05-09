import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CourseLandingPage from './pages/CourseLandingPage'
import TutorsPage from './pages/TutorsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import ScrollProgress from './components/ui/ScrollProgress'
import MouseGlow from './components/ui/MouseGlow'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollProgress />
      <MouseGlow />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/course" element={<CourseLandingPage />} />
        <Route path="/tutors" element={<TutorsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  )
}
