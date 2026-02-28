export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  description: string;
  image?: string;
  link?: string;
  category?: 'software' | 'electrical' | 'ai';
}