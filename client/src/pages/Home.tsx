import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ExpertiseSection from "@/components/ExpertiseSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import TeachingSection from "@/components/TeachingSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ExpertiseSection />
      <AboutSection />
      <SkillsSection />
      <TeachingSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
