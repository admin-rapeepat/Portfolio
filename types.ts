
export enum ProjectCategory {
  BRANDING = 'Branding',
  UI_UX = 'UI/UX',
  ILLUSTRATION = 'Illustration',
  MOTION = 'Motion'
}

export interface Project {
  id: string;
  title: string;
  thumbnail: string;
  category: ProjectCategory;
  content: string;
  tools: string[];
  createdAt: string;
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  link?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
