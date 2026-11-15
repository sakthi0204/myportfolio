import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Bug, Cpu, Activity, Shield, Database, Smartphone } from 'lucide-react';
import { skills, tools, methodologies } from '@/lib/portfolio-data';
import { useSkillAnimation } from '@/hooks/use-portfolio';

export default function SkillsSection() {
  const { animateSkill, isSkillAnimated } = useSkillAnimation();
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            skills.forEach((skill) => {
              setTimeout(() => {
                animateSkill(skill.name);
              }, Math.random() * 1000);
            });
          }
        });
      },
      { threshold: 0.5 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, [animateSkill]);

  const testingSkills = [
    { icon: Bug, name: "Manual Testing", description: "Critical path testing, exploratory testing" },
    { icon: Cpu, name: "Automation Testing", description: "Selenium, Cucumber, TestNG frameworks" },
    { icon: Activity, name: "Performance Testing", description: "Load testing, stress testing" },
    { icon: Shield, name: "Security Testing", description: "Vulnerability assessment, penetration testing" },
    { icon: Database, name: "Database Testing", description: "Data integrity, CRUD operations" },
    { icon: Smartphone, name: "Mobile Testing", description: "Cross-platform, responsive testing" },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-foreground">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Expertise across the full spectrum of software testing and quality assurance technologies
          </p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <motion.div 
            className="space-y-8"
            ref={skillsRef}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-foreground mb-6">Testing & Automation</h3>
            
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="skill-item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-foreground font-medium">{skill.name}</span>
                    <span className="text-primary">{skill.percentage}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3">
                    <div 
                      className={`skill-bar bg-primary h-3 rounded-full transition-all duration-2000 ease-in-out ${
                        isSkillAnimated(skill.name) ? '' : 'w-0'
                      }`}
                      style={{ 
                        width: isSkillAnimated(skill.name) ? `${skill.percentage}%` : '0%' 
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Frameworks & Tools */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-semibold text-foreground mb-6">Frameworks & Tools</h3>
            
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-muted border-border hover:border-primary transition-colors cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-accent" />
                        <span className="text-foreground">{tool}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            
            {/* Testing Methodologies */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-foreground mb-4">Testing Methodologies</h4>
              <div className="flex flex-wrap gap-2">
                {methodologies.map((method, index) => (
                  <motion.span
                    key={method}
                    className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm border border-primary/30"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {method}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Testing Expertise Grid */}
        <motion.div 
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-semibold text-foreground text-center mb-8">Testing Expertise</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testingSkills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-muted border-border hover:bg-primary/5 transition-colors group">
                    <CardContent className="p-6">
                      <Icon className="w-8 h-8 text-primary mb-3 group-hover:scale-110 transition-transform" />
                      <h4 className="font-semibold text-foreground mb-2">{skill.name}</h4>
                      <p className="text-sm text-muted-foreground">{skill.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
