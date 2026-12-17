import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SkillsSection from "@/components/SkillsSection";
import FeaturedProject from "@/components/FeaturedProject";
import AdditionalProjects from "@/components/AdditionalProjects";
import PracticalExperience from "@/components/PracticalExperience";
import EducationSection from "@/components/EducationSection";
import CertificationsSection from "@/components/CertificationsSection";
import SoftSkills from "@/components/SoftSkills";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#10131a] text-[#e1e2ec] flex flex-col font-sans selection:bg-blue-600/30 selection:text-blue-200">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <SkillsSection />
        <FeaturedProject />
        <AdditionalProjects />
        <PracticalExperience />
        <EducationSection />
        <CertificationsSection />
        <SoftSkills />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
