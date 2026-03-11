import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Doctor from "@/components/Doctor";
import TrustSection from "@/components/TrustSection";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Appointment from "@/components/Appointment";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Doctor />
      <TrustSection />
      <Testimonials />
      <Gallery />
      <Appointment />
      <WhyChooseUs />
    </>
  );
}


