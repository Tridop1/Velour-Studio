import TeamHero from '../components/team_components/TeamHero';
import TeamGrid from '../components/team_components/TeamGrid';
import CultureSection from '../components/team_components/CultureSection';
import HiringSection from '../components/team_components/HiringSection';

export default function Team() {
  return (
    <div className="pt-24">
      <TeamHero />
      <TeamGrid />
      <CultureSection />
      <HiringSection />
    </div>
  );
}
