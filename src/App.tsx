import { useState } from "react";
import "./App.css";
import CallToAction from "./components/CallToAction.tsx";
import ContactSection from "./components/ContactSection.tsx";
import FAQAccordion from "./components/FAQAccordion.tsx";
import FeaturesSection from "./components/FeaturesSection.tsx";
import Footer from "./components/Footer.tsx";
import HeroSection from "./components/HeroSection.tsx";
import LatestInsights from "./components/LatestInsights.tsx";
import Navbar from "./components/Navbar.tsx";
import StatisticsSection from "./components/StatisticsSection.tsx";
import TestimonialsSection from "./components/TestimonialsSection.tsx";
import TrialModal from "./components/TrialModal.tsx";
import {
  brandName,
  contactSection,
  cta,
  faqSection,
  features,
  featureCategories,
  featuresSection,
  footerLinkGroups,
  hero,
  insightsSection,
  monitors,
  navCtaLabel,
  navLinks,
  statistics,
  statisticsSection,
  tagline,
  testimonials,
  testimonialsSection
} from "./data/content.ts";
import { faqs } from "./data/faqs.ts";

// App assembles the page. It also owns the state that SEVERAL components need:
// three different buttons open the same trial window, so "isTrialOpen" lives here
// and each button receives a function that sets it (state lifted up).
function App() {
  const [isTrialOpen, setIsTrialOpen] = useState(false);

  function openTrial() {
    setIsTrialOpen(true);
  }

  function closeTrial() {
    setIsTrialOpen(false);
  }

  return (
    <div id="top">
      <Navbar brandName={brandName} links={navLinks} ctaLabel={navCtaLabel} onCtaClick={openTrial} />

      <main>
        <HeroSection
          eyebrow={hero.eyebrow}
          title={hero.title}
          description={hero.description}
          primaryLabel={hero.primaryLabel}
          onPrimaryClick={openTrial}
          secondaryButton={hero.secondaryButton}
          note={hero.note}
          monitors={monitors}
        />
        <FeaturesSection
          title={featuresSection.title}
          intro={featuresSection.intro}
          categories={featureCategories}
          features={features}
        />
        <StatisticsSection title={statisticsSection.title} statistics={statistics} />
        <LatestInsights title={insightsSection.title} intro={insightsSection.intro} />
        <TestimonialsSection title={testimonialsSection.title} testimonials={testimonials} />
        <FAQAccordion title={faqSection.title} intro={faqSection.intro} faqs={faqs} />
        <ContactSection title={contactSection.title} intro={contactSection.intro} />
        <CallToAction
          title={cta.title}
          description={cta.description}
          buttonLabel={cta.buttonLabel}
          onButtonClick={openTrial}
        />
      </main>

      <Footer brandName={brandName} tagline={tagline} linkGroups={footerLinkGroups} />

      {/* Conditional rendering with &&: the modal exists only while isTrialOpen is true */}
      {isTrialOpen && <TrialModal onClose={closeTrial} />}
    </div>
  );
}

export default App;
