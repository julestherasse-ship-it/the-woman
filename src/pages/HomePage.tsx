import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Universe from "@/components/sections/Universe";
import Services from "@/components/sections/Services";
import Signature from "@/components/sections/Signature";
import Experience from "@/components/sections/Experience";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Booking from "@/components/sections/Booking";
import Contact from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Universe />
        <Services />
        <Signature />
        <Experience />
        <Testimonials />
        <Gallery />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
