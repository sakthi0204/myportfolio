import { useState, useEffect } from 'react';

export const usePortfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return {
    activeSection,
    isScrolled,
    scrollToSection,
  };
};

export const useSkillAnimation = () => {
  const [animatedSkills, setAnimatedSkills] = useState<Set<string>>(new Set());

  const animateSkill = (skillName: string) => {
    setAnimatedSkills(prev => new Set(prev).add(skillName));
  };

  const isSkillAnimated = (skillName: string) => {
    return animatedSkills.has(skillName);
  };

  return {
    animateSkill,
    isSkillAnimated,
  };
};
