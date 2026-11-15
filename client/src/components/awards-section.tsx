import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Award, GraduationCap, CheckCircle, Medal } from 'lucide-react';
import { certifications, education } from '@/lib/portfolio-data';

export default function AwardsSection() {
  const awards = certifications.filter(cert => cert.type === 'award');
  const certs = certifications.filter(cert => cert.type === 'certification');

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4 text-foreground">Awards & Certifications</h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Awards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-background border-border h-full">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Trophy className="text-accent text-3xl mr-4" />
                  <h3 className="text-2xl font-bold text-foreground">Awards</h3>
                </div>
                <div className="space-y-6">
                  {awards.map((award, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Medal className="text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground">{award.name}</h4>
                        <p className="text-muted-foreground text-sm">
                          Outstanding performance for launching new HRMS system in Manila within 6 months
                        </p>
                        <p className="text-muted-foreground text-xs mt-1">
                          Automated manual process by 40%
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
          
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="bg-background border-border h-full">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Award className="text-accent text-3xl mr-4" />
                  <h3 className="text-2xl font-bold text-foreground">Certifications</h3>
                </div>
                <div className="space-y-4">
                  {certs.map((cert, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start space-x-4"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <CheckCircle className="text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-foreground">{cert.name}</h4>
                        <p className="text-muted-foreground text-sm">{cert.issuer}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
        
        {/* Education */}
        <motion.div 
          className="mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="bg-background border-border">
            <CardContent className="p-8">
              <div className="flex items-center mb-6">
                <GraduationCap className="text-accent text-3xl mr-4" />
                <h3 className="text-2xl font-bold text-foreground">Education</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {education.map((edu, index) => (
                  <motion.div
                    key={index}
                    className="flex items-start space-x-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <GraduationCap className="text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {edu.degree === 'MCA' ? 'Master of Computer Applications (MCA)' : 
                         'Bachelor of Business Administration (BBA)'}
                      </h4>
                      <p className="text-muted-foreground text-sm">{edu.institution}</p>
                      {edu.duration && edu.grade && (
                        <p className="text-muted-foreground text-xs">
                          {edu.duration} | {edu.grade}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
