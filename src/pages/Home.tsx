import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { GlobalDistributionNetwork } from "../components/GlobalDistributionNetwork";
import { FeaturedBooks } from "../components/FeaturedBooks";
import { Testimonials } from "../components/Testimonials";
import { CTA } from "../components/CTA";

export function Home() {
  return (
    <div>
      <Hero />
      <About />
      <GlobalDistributionNetwork />
      <FeaturedBooks />
      <Testimonials />
      <CTA />
    </div>
  );
}
