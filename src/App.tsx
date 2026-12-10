import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import FeaturesSection from './components/FeaturesSection'
import StatisticsSection from './components/StatisticsSection'
import TestimonialsSection from './components/TestimonialsSection'
import CallToAction from './components/CallToAction'
import Footer from './components/Footer'
import {
  brand,
  navLinks,
  heroContent,
  features,
  statistics,
  testimonials,
  footerLinks,
} from './data/content'

// App only puts the components together and gives each one its data
function App() {
  return (
    <>
      <Navbar brandName={brand.name} links={navLinks} ctaLabel="Start free trial" />

      <main>
        <HeroSection content={heroContent} />
        <FeaturesSection features={features} />
        <StatisticsSection statistics={statistics} />
        <TestimonialsSection testimonials={testimonials} />
        <CallToAction
          heading="Ready to bring your whole team into one workspace?"
          text="Start your 14-day free trial today. No credit card needed, and you can cancel any time."
          buttonLabel="Start your free trial"
        />
      </main>

      <Footer brandName={brand.name} tagline={brand.tagline} links={footerLinks} />
    </>
  )
}

export default App
