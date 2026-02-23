// CMS-Ready Config - All content loaded from JSON files
// Netlify CMS edits these JSON files, and Netlify rebuilds the site automatically

import companyData from './company.json';
import heroData from './hero.json';
import navigationData from './navigation.json';
import aboutData from './about.json';
import contactData from './contact.json';

// Import all services
import customHouseDesign from './services/custom-house-design.json';
import structuralEngineering from './services/structural-engineering.json';
import renovationExtensions from './services/renovation-extensions.json';
import permitDocumentation from './services/permit-documentation.json';
import interiorDesign from './services/interior-design.json';
import landscapeIntegration from './services/landscape-integration.json';

// Import all projects
import horizonResidence from './projects/horizon-residence.json';
import oakwoodManor from './projects/oakwood-manor.json';
import seasideRetreat from './projects/seaside-retreat.json';
import urbanLoft from './projects/urban-loft.json';
import mountainView from './projects/mountain-view.json';
import gardenPavilion from './projects/garden-pavilion.json';

// Types
export interface CompanyConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  founded: string;
  projectsCompleted: string;
  happyClients: string;
  awards: string;
}

export interface HeroConfig {
  headline: string;
  headlineHighlight: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
  stats: { value: string; label: string }[];
}

export interface NavigationConfig {
  logo: string;
  links: { label: string; href: string }[];
}

export interface ServiceConfig {
  title: string;
  icon: string;
  description: string;
  features: string[];
  order: number;
}

export interface ProjectConfig {
  title: string;
  category: string;
  location: string;
  description: string;
  image: string;
  stats: { sqft: string; beds: string; baths: string; year: string };
  featured: boolean;
  order: number;
}

export interface AboutConfig {
  title: string;
  subtitle: string;
  description: string;
  mission: string;
  vision: string;
  values: { title: string; description: string }[];
  team: { name: string; role: string; bio: string }[];
}

export interface ContactConfig {
  title: string;
  subtitle: string;
  description: string;
  form: {
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    projectTypeLabel: string;
    projectTypeOptions: string[];
    messageLabel: string;
    submitButton: string;
    successMessage: string;
  };
  info: {
    title: string;
    items: { icon: string; label: string; value: string }[];
  };
}

// Export all configs
export const company: CompanyConfig = companyData;
export const hero: HeroConfig = heroData;
export const navigation: NavigationConfig = navigationData;
export const about: AboutConfig = aboutData;
export const contact: ContactConfig = contactData;

// Services sorted by order
export const services: ServiceConfig[] = [
  customHouseDesign,
  structuralEngineering,
  renovationExtensions,
  permitDocumentation,
  interiorDesign,
  landscapeIntegration,
].sort((a, b) => a.order - b.order);

// Projects sorted by order
export const projects: ProjectConfig[] = [
  horizonResidence,
  oakwoodManor,
  seasideRetreat,
  urbanLoft,
  mountainView,
  gardenPavilion,
].sort((a, b) => a.order - b.order);

// Combined site config for backward compatibility
export const siteConfig = {
  company,
  navigation,
  hero,
  services: {
    title: 'Our Services',
    subtitle: 'Comprehensive engineering solutions for your dream home',
    description: 'We offer end-to-end services from initial concept to final construction documents, ensuring every detail of your vision comes to life.',
    items: services,
  },
  projects: {
    title: 'Featured Projects',
    subtitle: 'Explore our portfolio of exceptional residential designs',
    description: 'Each project represents a unique collaboration with our clients, resulting in homes that are as functional as they are beautiful.',
    items: projects,
  },
  about,
  contact,
  footer: {
    tagline: 'Designing dreams, building reality since 2015.',
    quickLinks: ['Home', 'Services', 'Projects', 'About', 'Contact'],
    services: services.slice(0, 5).map(s => s.title),
    social: {
      instagram: '#',
      linkedin: '#',
      facebook: '#',
      twitter: '#',
    },
    copyright: `© ${new Date().getFullYear()} ${company.name}. All rights reserved.`,
  },
};

export default siteConfig;
