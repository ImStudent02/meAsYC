// Data access layer (Server Side).
// Supports fetching Projects, Education, Experience, and Certifications.
// Automatically routes queries to Supabase or falls back to local data.json with dynamic text migration.
import fs from 'fs';
import path from 'path';
import { SiteContentMap, Project, EducationItem, ExperienceItem, CertificationItem } from "./types";
import { mockContent, mockProjects } from "./mock-data";
import { supabase, isSupabaseConfigured } from "./supabase";

// Mock certifications for initial template loading
const mockCertifications: CertificationItem[] = [
  {
    id: "cert-1",
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2024",
    url: "#",
    sort_order: 0
  },
  {
    id: "cert-2",
    title: "TensorFlow Developer Certificate",
    issuer: "Google",
    date: "2023",
    url: "#",
    sort_order: 1
  }
];

// Helper to safely read from local content/data.json file
function readLocalData() {
  try {
    const dataFilePath = path.join(process.cwd(), 'content', 'data.json');
    if (fs.existsSync(dataFilePath)) {
      const fileContents = fs.readFileSync(dataFilePath, 'utf8');
      return JSON.parse(fileContents);
    }
  } catch (error) {
    console.error("Error reading content/data.json:", error);
  }
  return { content: mockContent, projects: mockProjects };
}

// Parses old edu_text string format into structured Education objects
function parseEducationText(text: string): EducationItem[] {
  if (!text) return [];
  return text.split('\n\n').map((item, idx) => {
    const lines = item.split('\n');
    const degree = lines[0] || '';
    const details = lines[1] || '';
    const [institution, duration] = details.split(' | ');
    const description = lines.slice(2).join('\n');
    return {
      id: `edu-${idx + 1}`,
      degree,
      institution: (institution || 'Unknown Institution').trim(),
      duration: (duration || 'N/A').trim(),
      description,
      sort_order: idx
    };
  });
}

// Parses old exp_text string format into structured Experience objects
function parseExperienceText(text: string): ExperienceItem[] {
  if (!text) return [];
  return text.split('\n\n').map((item, idx) => {
    const lines = item.split('\n');
    const role = lines[0] || '';
    const details = lines[1] || '';
    const [company, duration] = details.split(' | ');
    const description = lines.slice(2).join('\n');
    return {
      id: `exp-${idx + 1}`,
      role,
      company: (company || 'Unknown Company').trim(),
      duration: (duration || 'N/A').trim(),
      description,
      sort_order: idx
    };
  });
}

// Fetch all site content.
export async function getSiteContent(): Promise<SiteContentMap> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from("site_content")
        .select("section_key, content_value");

      if (!error && data && data.length > 0) {
        const contentMap: Record<string, string> = {};
        data.forEach((row) => {
          contentMap[row.section_key] = row.content_value;
        });
        return { ...mockContent, ...contentMap } as SiteContentMap;
      }
    } catch (err) {
      console.error("Supabase error in getSiteContent:", err);
    }
  }

  const data = readLocalData();
  return { ...mockContent, ...(data.content || {}) } as SiteContentMap;
}

// Fetch all project cards.
export async function getProjects(): Promise<Project[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!error && data) return data as Project[];
    } catch (err) {
      console.error("Supabase error in getProjects:", err);
    }
  }

  const data = readLocalData();
  const projects = data.projects || mockProjects;
  return projects.sort((a: Project, b: Project) => a.sort_order - b.sort_order);
}

// Fetch all structured Education items.
export async function getEducation(): Promise<EducationItem[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from("education")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) return data as EducationItem[];
    } catch (err) {
      console.error("Supabase error in getEducation:", err);
    }
  }

  // Load from local file and migrate if the structured key is missing
  const data = readLocalData();
  if (data.education) {
    return data.education.sort((a: EducationItem, b: EducationItem) => a.sort_order - b.sort_order);
  }

  // Dynamic migration: Parse old flat text field if structured data is absent
  const content = data.content || mockContent;
  const oldText = content.edu_text || mockContent.edu_text;
  return parseEducationText(oldText);
}

// Fetch all structured Experience items.
export async function getExperience(): Promise<ExperienceItem[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from("experience")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) return data as ExperienceItem[];
    } catch (err) {
      console.error("Supabase error in getExperience:", err);
    }
  }

  // Load from local file and migrate if the structured key is missing
  const data = readLocalData();
  if (data.experience) {
    return data.experience.sort((a: ExperienceItem, b: ExperienceItem) => a.sort_order - b.sort_order);
  }

  // Dynamic migration: Parse old flat text field if structured data is absent
  const content = data.content || mockContent;
  const oldText = content.exp_text || mockContent.exp_text;
  return parseExperienceText(oldText);
}

// Fetch all structured Certification items.
export async function getCertifications(): Promise<CertificationItem[]> {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from("certifications")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) return data as CertificationItem[];
    } catch (err) {
      console.error("Supabase error in getCertifications:", err);
    }
  }

  const data = readLocalData();
  const certs = data.certifications || mockCertifications;
  return certs.sort((a: CertificationItem, b: CertificationItem) => a.sort_order - b.sort_order);
}
