import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { FeaturedBooks } from "../components/FeaturedBooks";
import { Testimonials } from "../components/Testimonials";
import { CTA } from "../components/CTA";

export function Home() {
  return (
    <div>
      <Hero />
      <About />
      <FeaturedBooks />
      <Testimonials />
      <CTA />
    </div>
  );
}
