export interface SkillItem {
  name: string;
  category: 'frontend' | 'backend' | 'cms' | 'tools' | 'growth';
  icon: string;
  color: string;
  level: number;
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: 'Development' | 'SEO & Growth' | 'Design & Creative';
  description: string;
  features: string[];
  iconName: string;
  gradient: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  fullDetails: string;
  technologies: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
  metrics: string;
  featured: boolean;
}

export interface ProcessStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  content: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  skillsAcquired: string[];
  status: 'completed' | 'active';
}
