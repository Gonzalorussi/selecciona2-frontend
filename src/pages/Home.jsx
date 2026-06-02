import HowItWorks from "../components/Home/HowItWorks";
import UpcomingMatches from "../components/Home/UpcomingMatches";
import Hero from "../components/Home/Hero";
import CTA from "../components/Home/CTASection";
import PlansSection from "../components/Home/PlansSection"

export default function Home() {
  return (
    <main>
    <Hero />
    <HowItWorks />
    <UpcomingMatches />
    <PlansSection />
    <CTA />
    </main>
  );
}