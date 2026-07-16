import { HeroSection } from "../sections/hero-sections";
import { Stats } from "../sections/stats";
import { Gallery } from "../sections/gallery";
import { WhyChooseUs } from "../sections/why-choose-us";
import { Testimonials } from "../sections/testimonials";
import { CallToAction } from "../sections/call-to-action";
import { Contact } from "../sections/contact";
import { Services } from "../sections/services";
import { AboutUs } from "../sections/about-us";
import { Portfolio } from "../sections/portfolio";

export function Home() {
  return (
    <>
      <div id="home">
        <HeroSection />
      </div>
      <Stats />
      <AboutUs />
      <Gallery />
      <Portfolio />
      <WhyChooseUs />
      <Services />
      <Testimonials />  
      <CallToAction />
      <div id="contact">
        <Contact />
      </div>
    </>
  );
}
