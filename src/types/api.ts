export interface Home {
  headline: string;
  displayName: string;
  bioLine1: string;
  bioLine2: string;
  ctaText: string;
  cvUrl: string;
  avatarUrl: string;
  statusText: string;
  githubHandle: string;
  githubUrl: string;
  linkedinUrl: string;
  featuredTitle: string;
  featuredDescription: string;
  featuredLiveUrl: string;
  featuredImageUrl: string;
  roleText: string;
}

export interface Contact {
  email: string;
  phone: string;
  location: string;
  contactHeading: string;
  contactText: string;
}

export interface Project {
  id: number;
  title: string;
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  showSite: boolean;
  siteUrl: string;
  showGithub: boolean;
  githubUrl: string;
  showMore: boolean;
  moreUrl: string;
  imageUrl: string;
}

export interface Skill {
  id: number;
  name: string;
  logoUrl: string;
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  issued: string;
  credentialUrl: string;
}

export interface Experience {
  id: number;
  type: "EDUCATION" | "EXPERIENCE";
  title: string;
  organization: string;
  dates: string;
}

export interface Portfolio {
  home: Home;
  contact: Contact;
  summary: string;
  projects: Project[];
  skills: Skill[];
  certifications: Certification[];
  experiences: Experience[];
}
