// TypeScript types for our database tables and app data

// Matches the "site_content" table - key/value store for page text
export interface SiteContent {
  section_key: string;
  content_value: string;
  updated_at?: string;
}

// Matches the "projects" table - portfolio project entries
export interface Project {
  id: string;
  title: string;
  description: string;
  image_url: string;
  project_url: string;
  tags: string;          // comma-separated tags like "React, Next.js"
  sort_order: number;
  created_at?: string;
}

// Shape of site content after we convert key-value pairs into an object
export interface SiteContentMap {
  hero_title: string;
  hero_subtitle: string;
  hero_description: string;
  about_title: string;
  about_text: string;
  about_skills: string;
  contact_email: string;
  contact_title: string;
  contact_subtitle: string;
  projects_title: string;
  projects_subtitle: string;
  games_title: string;
  games_subtitle: string;
  social_github: string;
  social_twitter: string;
  social_linkedin: string;
  about_card1_title: string;
  about_card1_text: string;
  about_card2_title: string;
  about_card2_text: string;
  edu_title: string;
  edu_text: string; // Will store education list as string/markdown
  exp_title: string;
  exp_text: string; // Will store experience list as string/markdown
  [key: string]: string;   // allow extra keys
}

// Game definition for the pluggable game section
export interface GameDef {
  id: string;
  title: string;
  description: string;
  icon: string;           // lucide icon name
  component: string;      // component identifier
}

// Interface for structured Education entries
export interface EducationItem {
  id: string;
  degree: string;        // E.g. "B.Tech in Computer Science"
  institution: string;   // E.g. "University of Tech"
  duration: string;      // E.g. "2020 - 2024"
  description: string;   // Additional details or bullet points
  sort_order: number;    // Ordering position
  created_at?: string;
}

// Interface for structured Experience entries
export interface ExperienceItem {
  id: string;
  role: string;          // E.g. "Senior Software Engineer"
  company: string;       // E.g. "Tech Solutions Inc"
  duration: string;      // E.g. "2024 - Present"
  description: string;   // Description of work / achievements
  sort_order: number;    // Ordering position
  created_at?: string;
}

// Interface for structured Certification entries
export interface CertificationItem {
  id: string;
  title: string;         // E.g. "AWS Certified Developer"
  issuer: string;        // E.g. "Amazon Web Services"
  date: string;          // E.g. "2024"
  url: string;           // Link to certification credential
  sort_order: number;    // Ordering position
  created_at?: string;
}
