import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/home/HeroSection'
import TrustSection from '../components/home/TrustSection'
import ChooseClassSection from '../components/home/ChooseClassSection'
import LiveClassesSection from '../components/home/LiveClassesSection'
import FeaturesSection from '../components/home/FeaturesSection'
import TeachersSection from '../components/home/TeachersSection'
import StudentProgressSection from '../components/home/StudentProgressSection'
import CategoriesSection from '../components/home/CategoriesSection'
import ParentTrustSection from '../components/home/ParentTrustSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import PricingSection from '../components/home/PricingSection'
import FAQSection from '../components/home/FAQSection'
import CTASection from '../components/home/CTASection'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bgLight">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <ChooseClassSection />
      <LiveClassesSection />
      <FeaturesSection />
      <TeachersSection />
      <StudentProgressSection />
      <CategoriesSection />
      <ParentTrustSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </div>
  )
}
