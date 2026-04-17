import Hero from '../components/home_components/Hero';
import ServicePreview from '../components/home_components/Service-Preview';
import StyleistSpotlight from '../components/home_components/StyleistSpotlight';
import AboutTeaser from '../components/home_components/AboutTeaser';
import MarqueeTicker from '../components/home_components/MarqueeTicker';
import ServiceQuiz from '../components/home_components/ServiceQuiz';
import Testimonials from '../components/home_components/Testimonials';
import InstagramGrid from '../components/home_components/InstagramGrid';
import CTABanner from '../components/home_components/CTABanner';
import Newsletter from '../components/home_components/Newsletter';

export default function Home() {
  return (
    <div className="overflow-hidden relative">
      <div className="diagonal-line" />
      
      {/* HERO SECTION */}
      <Hero/>

      {/* MARQUEE TICKER */}
      <MarqueeTicker/>

      {/* SERVICES PREVIEW */}
      <ServicePreview/>

      {/* FEATURE 1: STYLIST SPOTLIGHT */}
      <StyleistSpotlight/>

      {/* ABOUT TEASER */}
      <AboutTeaser/>

      {/* FEATURE 2: SERVICE QUIZ TEASER */}
      <ServiceQuiz/>

      {/* TESTIMONIALS */}
      <Testimonials/>

      {/* INSTAGRAM GRID */}
      <InstagramGrid/>

      {/* CTA BANNER */}
      <CTABanner/>

      {/* FEATURE 3: NEWSLETTER SIGNUP */}
      <Newsletter/>
    </div>
  );
}
