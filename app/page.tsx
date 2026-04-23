import Hero from "@/components/Hero";
import StatsBand from "@/components/StatsBand";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <Marquee />
      <About />
      <BeforeAfterSection />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <CTA />
    </>
  );
}
