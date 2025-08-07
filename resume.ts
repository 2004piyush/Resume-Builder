export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn: string;
  website: string;
  summary: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
  achievements: string[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  current: boolean;
  location: string;
  description: string[];
}

export interface Project {
  id: string;
  name: string;
  technologies: string[];
  description: string;
  link: string;
  highlights: string[];
}

export interface Skill {
  category: string;
  skills: string[];
}

export interface Resume {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: Skill[];
  certifications: string[];
  achievements: string[];
}

export type ResumeTemplate = 'modern' | 'classic' | 'minimal';

export interface AISuggestion {
  id: string;
  section: string;
  type: 'improvement' | 'addition' | 'optimization';
  title: string;
  description: string;
  original: string;
  suggested: string;
}