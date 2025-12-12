// Common types for the application

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  dropdown?: NavItem[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image?: string;
  bio?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  category: string;
  technologies?: string[];
  link?: string;
}

export interface Partner {
  id: string;
  name: string;
  logo?: string;
  image?: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Achievement {
  id: string;
  number: string;
  label: string;
  icon?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  text: string;
  image?: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  isOpen?: boolean;
}

