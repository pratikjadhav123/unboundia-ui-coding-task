import { Service, Project, Partner, Feature, Achievement, Testimonial, FAQ, TeamMember } from '@/types';

export const services: Service[] = [
  {
    id: '1',
    title: 'Graphics Design',
    description: 'Sed perspiciatis unde omnis natus error voluptatem',
    icon: '/icon-graphics-design.png',
  },
  {
    id: '2',
    title: 'Ideation & Evaluation',
    description: 'Sed perspiciatis unde omnis natus error voluptatem',
    icon: '/icon-ideation.png',
  },
  {
    id: '3',
    title: 'Brand Identity',
    description: 'Sed perspiciatis unde omnis Nihilenim error voluptatem',
    icon: '/icon-brand-identity.png',
  },
  {
    id: '4',
    title: 'Custome Service',
    description: 'Sed perspiciatis unde omnis natus error voluptatem',
    icon: '/icon-custom-service.png',
  },
  {
    id: '5',
    title: 'Web Strategy',
    description: 'Sed perspiciatis unde omnis natus error voluptatem',
    icon: '/icon-web-strategy.png',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'John Doe',
    role: 'Lead Developer',
    bio: 'Experienced full-stack developer with 10+ years in the industry.',
  },
  {
    id: '2',
    name: 'Jane Smith',
    role: 'UI/UX Designer',
    bio: 'Creative designer passionate about creating beautiful user experiences.',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    role: 'Project Manager',
    bio: 'Dedicated project manager ensuring smooth delivery of projects.',
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Tech Website Solution',
    category: 'Marketing',
    description: 'Modern website solution for tech companies',
    image: '/project-1.png',
  },
  {
    id: '2',
    title: 'App Platform Integration',
    category: 'Tecnology',
    description: 'Seamless platform integration for mobile apps',
    image: '/project-2.png',
  },
  {
    id: '3',
    title: 'Software Tools Development',
    category: 'Software',
    description: 'Custom software tools for business growth',
    image: '/project-3.png',
  },
];

export const partners: Partner[] = [
  { id: '1', name: 'MÖVENPICK', image: '/slide-one.png' },
  { id: '2', name: 'راز اموال', image: '/slide-two.png' },
  { id: '3', name: 'ROSEGAL', image: '/slide-three.png' },
  { id: '4', name: 'إياب', image: '/slide-four.png' },
  { id: '5', name: 'ضمان', image: '/slide-five.png' },
];

export const features: Feature[] = [
  {
    id: '1',
    title: 'Business Growth',
    description: 'Sed perspiciatis unde omnis natus error voluptatem',
    icon: '/icon-business-growth.png',
  },
  {
    id: '2',
    title: 'User Research',
    description: 'Sed perspiciatis unde omnis natus error voluptatem',
    icon: '/icon-user-research.png',
  },
  {
    id: '3',
    title: 'Big Data Solution',
    description: 'Sed perspiciatis unde omnis natus error voluptatem',
    icon: '/icon-big-data.png',
  },
  {
    id: '4',
    title: 'Product Design',
    description: 'Sed perspiciatis unde omnis natus error voluptatem',
    icon: '/icon-product-design.png',
  },
];

export const achievements: Achievement[] = [
  {
    id: '1',
    number: '150',
    label: 'Project Completed',
    icon: '/achievement-1.png',
  },
  {
    id: '2',
    number: '250',
    label: 'Satisfied Clients',
    icon: '/achievement-2.png',
  },
  {
    id: '3',
    number: '50',
    label: 'Expert Teams',
    icon: '/achievement-3.png',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Richard S. Brooks',
    role: 'CEO & Founder',
    text: 'Sed ut perspiciatis unde natus error sitwa voluptatem accusantium laudant totames aperiam eaque abillo beatae vitae',
  },
  {
    id: '2',
    name: 'Gars G. Bernhardt',
    role: 'CEO & Founder',
    text: 'Sed ut perspiciatis unde natus error sitwa voluptatem accusantium laudant totames aperiam eaque abillo beatae vitae',
  },
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'Why SEO Growth Business Strategy ?',
    answer: '',
    isOpen: false,
  },
  {
    id: '2',
    question: 'How We Help Your Projects?',
    answer: 'On the other hand denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment blinded.',
    isOpen: true,
  },
  {
    id: '3',
    question: 'Why SEO Growth Business Strategy?',
    answer: '',
    isOpen: false,
  },
];

export const serviceTags = [
  'Tech Solutions',
  'IT Consulting',
  'Web Solutions',
  'Business Growth',
  'Product Design',
];
