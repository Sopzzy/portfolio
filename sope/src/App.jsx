import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesBar from './components/ServicesBar';
import AboutSection from './components/AboutSection';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import ProjectModal from './components/ProjectModal';
import ContactModal from './components/ContactModal';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useScrollReveal();

  return (
    <div className="min-h-screen bg-[#D4D3CB] text-[#141414] font-body selection:bg-[#141414] selection:text-[#D4D3CB]">
      {/* Top Navigation */}
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Main Personal Portfolio Flow */}
      <main>
        <Hero onOpenContact={() => setIsContactOpen(true)} />
        <ServicesBar />
        <AboutSection onOpenContact={() => setIsContactOpen(true)} />
        <Portfolio onSelectProject={(project) => setSelectedProject(project)} />
        <Testimonials />
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Case Study Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Contact Inquiry Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
