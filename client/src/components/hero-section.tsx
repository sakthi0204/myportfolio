import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, ArrowDown } from 'lucide-react';
import { FaLinkedin, FaEnvelope, FaGithub } from 'react-icons/fa';
import { personalInfo, contactInfo } from '@/lib/portfolio-data';
import profileImage from '@/assets/profile/profile.png';

interface HeroSectionProps {
  onViewWork: () => void;
}

export default function HeroSection({ onViewWork }: HeroSectionProps) {
  const handleDownloadResume = async () => {
    try {
      const response = await fetch('/api/resume/download');
      
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Resume download failed:', errorData.message);
        alert('Resume download is currently unavailable. Please contact me directly for my resume.');
        return;
      }
      
      // Create blob from response
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      // Create temporary download link
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Sakthi_Prakash_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Resume download error:', error);
      alert('Resume download failed. Please try again or contact me directly.');
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary rounded-full floating-animation"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent rounded-full floating-animation-delayed"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Professional headshot */}
          <motion.img 
            src={profileImage} 
            alt="Sakthi Prakash - Professional headshot" 
            className="w-32 h-32 rounded-full mx-auto mb-8 border-4 border-primary shadow-2xl object-cover"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
          />
          
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="text-foreground">{personalInfo.name.split(' ')[0]}</span>{' '}
            <span className="text-primary">{personalInfo.name.split(' ')[1]}</span>
          </motion.h1>
          
          <motion.div 
            className="text-xl md:text-2xl text-muted-foreground mb-8 h-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            {personalInfo.title}
          </motion.div>
          
          <motion.p 
            className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {personalInfo.summary}
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <Button 
              onClick={onViewWork}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all shadow-lg"
            >
              View My Work
              <ArrowDown className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              onClick={handleDownloadResume}
              variant="outline"
              className="border-border hover:border-primary text-muted-foreground hover:text-primary px-8 py-4 text-lg font-semibold transition-all"
            >
              <Download className="mr-2 w-5 h-5" />
              Download Resume
            </Button>
          </motion.div>
          
          <motion.div 
            className="flex justify-center space-x-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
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
              href="#"
              className="text-muted-foreground hover:text-primary text-2xl transition-colors"
            >
              <FaGithub />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
