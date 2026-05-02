import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import CTA from '@/components/CTA';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      <div className="flex-1">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Testimonials />
        <CTA />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
