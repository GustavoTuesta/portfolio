export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export interface HeroMetadataItem {
  readonly label: string;
  readonly value: string;
}

export interface HeroContent {
  readonly name: string;
  readonly initials: string;
  readonly headline: string;
  readonly location: string;
  readonly availability: string;
  readonly experienceFact: string;
  readonly summary: string;
  readonly primaryCtaLabel: string;
  readonly primaryCtaHref: string;
  readonly cvUrl: string | null;
  readonly cvDownloadLabel: string;
  readonly cvRequestLabel: string;
  readonly cvRequestMailto: string;
  readonly metadata: readonly HeroMetadataItem[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly role: string;
  readonly period: string;
  readonly context: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
}

export type ArchitectureNodeId = 'bot' | 'api' | 'db' | 'web';

export interface ArchitectureNode {
  readonly id: ArchitectureNodeId;
  readonly name: string;
  readonly stack: string;
  readonly roleLabel: string;
  readonly summary: string;
  readonly responsibilities: readonly string[];
}

export interface ProjectItem {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly badge?: string;
  readonly imageUrl?: string;
  readonly imageAlt?: string;
  readonly problem: string;
  readonly solution: string;
  readonly role: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
  readonly architectureNodes?: readonly ArchitectureNode[];
  readonly repositoryUrl?: string;
  readonly liveUrl?: string;
}

export interface SkillCategory {
  readonly id: string;
  readonly index: string;
  readonly title: string;
  readonly items: readonly string[];
  readonly note?: string;
}

export interface EducationInfo {
  readonly degree: string;
  readonly institution: string;
  readonly location: string;
}

export interface AboutContent {
  readonly paragraphs: readonly string[];
  readonly education: EducationInfo;
  readonly principlesTitle: string;
  readonly principles: readonly string[];
}

export interface SocialLink {
  readonly id: 'linkedin' | 'github' | 'instagram';
  readonly label: string;
  readonly url: string;
  readonly handle: string;
}

export interface ContactContent {
  readonly title: string;
  readonly description: string;
  readonly email: string;
  readonly cvUrl: string | null;
  readonly cvDownloadLabel: string;
  readonly cvRequestLabel: string;
  readonly cvRequestMailto: string;
  readonly socialLinks: readonly SocialLink[];
}

export interface PortfolioData {
  readonly navItems: readonly NavItem[];
  readonly hero: HeroContent;
  readonly experiences: readonly ExperienceItem[];
  readonly projects: readonly ProjectItem[];
  readonly skillCategories: readonly SkillCategory[];
  readonly about: AboutContent;
  readonly contact: ContactContent;
}
