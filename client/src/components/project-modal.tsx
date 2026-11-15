import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { projects } from '@/lib/portfolio-data';

interface ProjectModalProps {
  projectId: string | null;
  onClose: () => void;
}

export default function ProjectModal({ projectId, onClose }: ProjectModalProps) {
  const project = projectId ? projects.find(p => p.id === projectId) : null;

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-background rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-border"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-8">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4">
                <h2 className="text-3xl font-bold text-foreground">{project.title}</h2>
                <Badge 
                  variant={project.status === 'active' ? 'default' : 'secondary'}
                  className={project.status === 'active' ? 'bg-accent text-accent-foreground' : ''}
                >
                  {project.status === 'active' ? 'Active' : 'Completed'}
                </Badge>
              </div>
              <Button
                onClick={onClose}
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="w-6 h-6" />
              </Button>
            </div>
            
            <div className="mb-8">
              <img 
                src={project.imageUrl} 
                alt={project.title}
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>

            <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
              {project.description}
            </p>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                <CheckCircle className="w-5 h-5 text-accent mr-2" />
                Key Achievements
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {project.achievements.map((achievement, index) => (
                  <Card key={index} className="bg-muted/50 border-border">
                    <CardContent className="p-4">
                      <div className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-accent mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">{achievement}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                <Tag className="w-5 h-5 text-primary mr-2" />
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech) => (
                  <Badge 
                    key={tech} 
                    variant="outline"
                    className="bg-primary/10 text-primary border-primary/30 px-3 py-1"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 mr-2" />
              <strong className="mr-2">Timeline:</strong> {project.timeline}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
