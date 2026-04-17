import OurStory from '../components/contact_components/OurStory';
import ContactAndHours from '../components/contact_components/ContactAndHours';
import MapSection from '../components/contact_components/MapSection';
import VirtualConsultation from '../components/contact_components/VirtualConsultation';
import SocialLinks from '../components/contact_components/SocialLinks';

export default function Contact() {
  return (
    <div className="pt-24">
      <OurStory />
      <ContactAndHours />
      <MapSection />
      <VirtualConsultation />
      <SocialLinks />
    </div>
  );
}
