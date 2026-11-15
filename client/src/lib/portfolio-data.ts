// Import project images
import hrmsImage from '@/assets/projects/hrms-platform.jpg';
import cdrImage from '@/assets/projects/cdr-module.jpg';
import eibImage from '@/assets/projects/eib-module.jpg';
import websiteImage from '@/assets/projects/website-testing.jpg';

export interface Skill {
  name: string;
  percentage: number;
  category: 'technical' | 'testing';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  achievements: string[];
  technologies: string[];
  timeline: string;
  status: 'active' | 'completed';
  imageUrl: string;
}

export interface Experience {
  title: string;
  company: string;
  location: string;
  duration: string;
  current: boolean;
  responsibilities: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  type: 'certification' | 'award';
}

export interface Education {
  degree: string;
  institution: string;
  duration?: string;
  grade?: string;
}

export const skills: Skill[] = [
  { name: "Test Leadership & Strategy", percentage: 95, category: 'testing' },
  { name: "Business Analysis", percentage: 90, category: 'testing' },
  { name: "Selenium WebDriver", percentage: 90, category: 'technical' },
  { name: "API Testing (Postman)", percentage: 85, category: 'technical' },
  { name: "Requirements Gathering", percentage: 88, category: 'testing' },
  { name: "HRMS Domain Expertise", percentage: 92, category: 'testing' },
  { name: "Java & Python", percentage: 80, category: 'technical' },
  { name: "SQL & Database Management", percentage: 75, category: 'technical' },
  { name: "CI/CD (Jenkins)", percentage: 70, category: 'technical' },
];

export const testingSkills = [
  "Manual Testing",
  "Automated Testing", 
  "Performance Testing",
  "Security Testing",
  "Regression Testing",
  "API Testing",
  "Cross-browser Testing",
  "Mobile Testing"
];

export const tools = [
  "Cucumber",
  "JUnit", 
  "TestNG",
  "Maven",
  "Git/SCM",
  "JIRA",
  "Apache Superset",
  "MySQL"
];

export const methodologies = [
  "Agile-Scrum Framework",
  "Business Requirements Analysis",
  "Stakeholder Management",
  "Test Strategy Planning",
  "Risk Assessment & Mitigation",
  "UAT Coordination",
  "SDLC Management",
  "Process Automation"
];

export const projects: Project[] = [
  {
    id: "hrms-comprehensive",
    title: "Enterprise HRMS Platform", 
    description: "Leading comprehensive testing strategy for an integrated Human Resource Management System encompassing recruitment, employee management, and organizational workflows as Test Lead, Business Analyst, and Subject Matter Expert.",
    achievements: [
      "Successfully launched HRMS in Manila within 6 months",
      "40% automation of manual HR processes",
      "25% increase in recruitment efficiency through CDR module",
      "20% reduction in post-deployment issues through rigorous testing"
    ],
    technologies: ["Selenium", "Cucumber", "JUnit", "POM", "Maven", "Git", "Jenkins", "API Testing", "Postman", "MySQL"],
    timeline: "February 2022 - Current",
    status: "active",
    imageUrl: hrmsImage
  },
  {
    id: "cdr-module",
    title: "CDR - Candidate Repository Module", 
    description: "Spearheaded testing and business analysis for the recruitment module within the HRMS platform, transforming the hiring process through innovative testing strategies and requirement gathering.",
    achievements: [
      "Revamped recruitment procedures with streamlined workflows",
      "Enhanced applicant experience through comprehensive UAT",
      "Implemented data-driven test automation framework",
      "Optimized candidate tracking and management processes"
    ],
    technologies: ["Test Automation", "Business Analysis", "UAT Coordination", "JIRA", "Requirements Gathering"],
    timeline: "February 2022 - Current",
    status: "active",
    imageUrl: cdrImage
  },
  {
    id: "eib-module", 
    title: "EIB - Employee Info Bank Module",
    description: "Led testing initiatives for the employee information management module, focusing on HR integrations, data integrity, and workflow automation as both technical lead and business analyst.",
    achievements: [
      "50-60% reduction in manual HR processes through automation",
      "Comprehensive integration testing across multiple HR systems",
      "Established robust data validation frameworks",
      "Streamlined employee lifecycle management workflows"
    ],
    technologies: ["Integration Testing", "Data Validation", "API Testing", "Business Process Analysis", "MySQL"],
    timeline: "February 2022 - Current",
    status: "active", 
    imageUrl: eibImage
  },
  {
    id: "iopex-website",
    title: "iOPEX Corporate Website",
    description: "Conducted comprehensive website testing ensuring optimal performance, security, and user experience across all digital touchpoints for the organization's primary web presence.",
    achievements: [
      "Comprehensive functional testing coverage",
      "Cross-browser and cross-device compatibility validation", 
      "Performance optimization and security compliance",
      "Accessibility standards implementation"
    ],
    technologies: ["Cross-browser Testing", "Performance Testing", "Security Testing", "Accessibility Testing"],
    timeline: "February 2022 - Current", 
    status: "active",
    imageUrl: websiteImage
  }
];

export const experience: Experience = {
  title: "Senior Test Lead | Business Analyst | Subject Matter Expert",
  company: "IOPEX Technologies", 
  location: "Chennai, Tamil Nadu",
  duration: "February 2022 - Current",
  current: true,
  responsibilities: [
    "🎯 Business Analysis Excellence: Leading requirements gathering, stakeholder management, and business process analysis for Enterprise HRMS platform, ensuring 100% alignment between business needs and technical solutions",
    "📊 Subject Matter Expert Leadership: Serving as domain expert for HR technology solutions, providing strategic guidance on CDR (Candidate Repository) and EIB (Employee Info Bank) modules with deep understanding of HR workflows and compliance requirements", 
    "🔧 Test Strategy & Execution: Architecting comprehensive testing frameworks covering functional, integration, and performance testing with focus on defect prevention and quality assurance across entire SDLC",
    "👥 Stakeholder Collaboration: Facilitating cross-functional communication between business users, development teams, and C-level executives, translating complex technical concepts into business value propositions",
    "📈 Process Optimization & Automation: Driving digital transformation initiatives that achieved 50-60% reduction in manual HR processes and successful Manila deployment within 6 months timeline",
    "🚀 Project Management Excellence: Managing end-to-end delivery lifecycle with risk analysis, resource planning, and milestone tracking using JIRA workflows and agile methodologies",
    "📋 Documentation & Knowledge Transfer: Creating comprehensive business requirement documents, test strategies, and user training materials ensuring knowledge continuity and regulatory compliance",
    "🎓 Mentorship & Training: Leading UAT sessions, training business users, and developing junior team members in BA practices and domain expertise"
  ]
};

export const certifications: Certification[] = [
  { name: "Apache Superset Course", issuer: "Udemy", type: "certification" },
  { name: "Python Selenium Automation Course", issuer: "Udemy", type: "certification" },
  { name: "API Rest-Assured Full Stack Testing Course", issuer: "Testleaf", type: "certification" },
  { name: "i-rise certificates", issuer: "HRBP director and manager", type: "award" }
];

export const education: Education[] = [
  { degree: "MCA", institution: "MADRAS UNIVERSITY" },
  { degree: "BBA", institution: "Dr. M.G.R EDUCATIONAL & RESEARCH INSTITUTE", duration: "2017-2020", grade: "74.68%" }
];

export const contactInfo = {
  email: "asakthiprakash555@gmail.com",
  phone: "+91 9176535924", 
  location: "Chennai, Tamil Nadu 600 077",
  linkedin: "https://www.linkedin.com/in/sakthiprakash0204"
};

export const personalInfo = {
  name: "Sakthi Prakash",
  title: "Test Lead | Business Analyst | QA Subject Matter Expert",
  summary: "Experienced Test Lead and Business Analyst specializing in Enterprise HRMS solutions, driving quality assurance through strategic testing, automation frameworks, and stakeholder collaboration. Leading end-to-end testing initiatives that bridge technical excellence with business requirements.",
  languages: ["English", "Tamil"]
};
