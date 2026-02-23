import { useState, useEffect } from 'react';

// Types for our config files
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

// Generic config loader
async function loadConfig<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`Failed to load ${path}`);
    return await response.json();
  } catch (error) {
    console.error(`Error loading config from ${path}:`, error);
    return null;
  }
}

// Load all configs from a folder
async function loadConfigsFromFolder<T>(folder: string): Promise<T[]> {
  // For static sites, we'll need to import the files directly
  // This is a workaround for the fact that we can't dynamically list files
  try {
    const configs: T[] = [];
    
    // Try to load known service files
    if (folder === '/src/config/services') {
      const serviceFiles = [
        '/src/config/services/custom-house-design.json',
        '/src/config/services/structural-engineering.json',
        '/src/config/services/renovation-extensions.json',
        '/src/config/services/permit-documentation.json',
        '/src/config/services/interior-design.json',
        '/src/config/services/landscape-integration.json',
      ];
      
      for (const file of serviceFiles) {
        const config = await loadConfig<T>(file);
        if (config) configs.push(config);
      }
    }
    
    // Try to load known project files
    if (folder === '/src/config/projects') {
      const projectFiles = [
        '/src/config/projects/horizon-residence.json',
        '/src/config/projects/oakwood-manor.json',
        '/src/config/projects/seaside-retreat.json',
        '/src/config/projects/urban-loft.json',
        '/src/config/projects/mountain-view.json',
        '/src/config/projects/garden-pavilion.json',
      ];
      
      for (const file of projectFiles) {
        const config = await loadConfig<T>(file);
        if (config) configs.push(config);
      }
    }
    
    // Sort by order field
    return configs.sort((a: any, b: any) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    console.error(`Error loading configs from ${folder}:`, error);
    return [];
  }
}

// Hook for company config
export function useCompanyConfig() {
  const [config, setConfig] = useState<CompanyConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfig<CompanyConfig>('/src/config/company.json').then((data) => {
      setConfig(data);
      setLoading(false);
    });
  }, []);

  return { config, loading };
}

// Hook for hero config
export function useHeroConfig() {
  const [config, setConfig] = useState<HeroConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfig<HeroConfig>('/src/config/hero.json').then((data) => {
      setConfig(data);
      setLoading(false);
    });
  }, []);

  return { config, loading };
}

// Hook for navigation config
export function useNavigationConfig() {
  const [config, setConfig] = useState<NavigationConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfig<NavigationConfig>('/src/config/navigation.json').then((data) => {
      setConfig(data);
      setLoading(false);
    });
  }, []);

  return { config, loading };
}

// Hook for services configs
export function useServicesConfig() {
  const [configs, setConfigs] = useState<ServiceConfig[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfigsFromFolder<ServiceConfig>('/src/config/services').then((data) => {
      setConfigs(data);
      setLoading(false);
    });
  }, []);

  return { configs, loading };
}

// Hook for projects configs
export function useProjectsConfig() {
  const [configs, setConfigs] = useState<ProjectConfig[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfigsFromFolder<ProjectConfig>('/src/config/projects').then((data) => {
      setConfigs(data);
      setLoading(false);
    });
  }, []);

  return { configs, loading };
}

// Hook for about config
export function useAboutConfig() {
  const [config, setConfig] = useState<AboutConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfig<AboutConfig>('/src/config/about.json').then((data) => {
      setConfig(data);
      setLoading(false);
    });
  }, []);

  return { config, loading };
}

// Hook for contact config
export function useContactConfig() {
  const [config, setConfig] = useState<ContactConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConfig<ContactConfig>('/src/config/contact.json').then((data) => {
      setConfig(data);
      setLoading(false);
    });
  }, []);

  return { config, loading };
}
