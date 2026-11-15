import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { personalInfo } from '@/lib/portfolio-data';

export default function AboutSection() {
  const stats = [
    { value: "25%", label: "Hiring Efficiency Increase" },
    { value: "20%", label: "Reduction in Post-Launch Issues" },
    { value: "50-60%", label: "Manual Process Reduction" },
    { value: "40%", label: "Process Automation" },
  ];

  const topSkills = ["Java", "Python", "Selenium", "API Testing", "Test Automation"];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-foreground">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl p-8 border border-border">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary-foreground">QA</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Test Leadership</h3>
                      <p className="text-sm text-muted-foreground">Strategic Testing & Quality Assurance</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background/50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-primary">5</div>
                      <div className="text-sm text-muted-foreground">Years Experience</div>
                    </div>
                    <div className="bg-background/50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-accent">HRMS</div>
                      <div className="text-sm text-muted-foreground">Domain Expert</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              As a dedicated Test Engineer at IOPEX Technologies, I bring comprehensive expertise in 
              software testing lifecycle management, from requirements gathering to deployment validation. 
              My passion lies in creating robust testing frameworks that ensure seamless user experiences.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              With hands-on experience in both manual and automated testing, I specialize in building 
              scalable test automation solutions using Selenium, API testing with Postman, and implementing 
              CI/CD pipelines with Jenkins.
            </p>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-background border-border">
                    <CardContent className="p-6 text-center">
                      <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                      <div className="text-muted-foreground text-sm">{stat.label}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              {topSkills.map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
