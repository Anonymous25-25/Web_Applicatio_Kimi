export interface Project {
  id: number;
  index: string;
  year: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  pattern: 'grid' | 'lines' | 'circles';
  accentColor: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface Service {
  id: number;
  index: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
}

export interface Skill {
  label: string;
  percentage: number;
}

export interface Stat {
  target: number;
  label: string;
  suffix?: string;
}
