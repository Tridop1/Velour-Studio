import ServicesHero from '../components/services_components/ServicesHero';
import ServiceGrid from '../components/services_components/ServiceGrid';
import ServiceAddons from '../components/services_components/ServiceAddons';
import BeforeAfterSlider from '../components/services_components/BeforeAfterSlider';
import Packages from '../components/services_components/Packages';
import MembershipInfo from '../components/services_components/MembershipInfo';
import GiftCards from '../components/services_components/GiftCards';
import ServicesFAQ from '../components/services_components/ServicesFAQ';

export default function Services() {
  return (
    <div className="pt-24">
      <ServicesHero />
      <ServiceGrid />
      <ServiceAddons />
      <BeforeAfterSlider />
      <Packages />
      <MembershipInfo />
      <GiftCards />
      <ServicesFAQ />
    </div>
  );
}
