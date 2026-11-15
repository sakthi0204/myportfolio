import Navigation from '@/components/navigation';
import HeroSection from '@/components/hero-section';
import AboutSection from '@/components/about-section';
import SkillsSection from '@/components/skills-section';
import ProjectsSection from '@/components/projects-section';
import ExperienceSection from '@/components/experience-section';
import AwardsSection from '@/components/awards-section';
import ContactSection from '@/components/contact-section';
import { Card, CardContent } from '@/components/ui/card';
import { FaLinkedin, FaEnvelope, FaPhone, FaGithub } from 'react-icons/fa';
import { contactInfo, personalInfo } from '@/lib/portfolio-data';
import { usePortfolio } from '@/hooks/use-portfolio';

export default function Portfolio() {
  const { scrollToSection } = usePortfolio();

  const handleViewWork = () => {
    scrollToSection('projects');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main>
        <HeroSection onViewWork={handleViewWork} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <AwardsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-muted border-t border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center space-x-6 mb-8">
              <a 
                href={contactInfo.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary text-2xl transition-colors"
              >
                <FaLinkedin />
              </a>
              <a 
                href={`mailto:${contactInfo.email}`}
                className="text-muted-foreground hover:text-primary text-2xl transition-colors"
              >
                <FaEnvelope />
              </a>
              <a 
                href={`tel:${contactInfo.phone}`}
                className="text-muted-foreground hover:text-primary text-2xl transition-colors"
              >
                <FaPhone />
              </a>
              <a 
                href="#"
                className="text-muted-foreground hover:text-primary text-2xl transition-colors"
              >
                <FaGithub />
              </a>
            </div>
            <p className="text-muted-foreground mb-4">© 2024 {personalInfo.name}. All rights reserved.</p>
            <p className="text-muted-foreground text-sm">Built with passion for quality assurance and testing excellence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
