// Client-side API wrapper for admin dashboard.
// Performs GET/POST requests to /api/data endpoints to manage content, projects, education, experience, and certifications.
import { SiteContentMap, Project, EducationItem, ExperienceItem, CertificationItem } from "./types";
import { mockContent, mockProjects } from "./mock-data";

// Fetch Site Content
export async function fetchSiteContent(): Promise<SiteContentMap> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch data');
    const data = await res.json();
    return { ...mockContent, ...(data.content || {}) } as SiteContentMap;
  } catch (error) {
    console.error("Failed to fetch content:", error);
    return mockContent;
  }
}

// Fetch Projects
export async function fetchProjects(): Promise<Project[]> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch projects');
    const data = await res.json();
    const projects = data.projects || mockProjects;
    return projects.sort((a: Project, b: Project) => a.sort_order - b.sort_order);
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    return mockProjects;
  }
}

// Update Site Content key
export async function updateSiteContent(key: string, value: string): Promise<boolean> {
  try {
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'content',
        payload: { [key]: value }
      })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to update site content:", error);
    return false;
  }
}

// Create Project
export async function createProject(project: Omit<Project, "id" | "created_at">): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    const currentProjects = data.projects || [];
    
    const newProject: Project = {
      ...project,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    currentProjects.push(newProject);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'projects', payload: currentProjects })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to create project:", error);
    return false;
  }
}

// Update Project
export async function updateProject(id: string, updates: Partial<Project>): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    let currentProjects = data.projects || [];
    
    currentProjects = currentProjects.map((p: Project) => 
      p.id === id ? { ...p, ...updates } : p
    );
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'projects', payload: currentProjects })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to update project:", error);
    return false;
  }
}

// Delete Project
export async function deleteProject(id: string): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    let currentProjects = data.projects || [];
    
    currentProjects = currentProjects.filter((p: Project) => p.id !== id);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'projects', payload: currentProjects })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to delete project:", error);
    return false;
  }
}

// Fetch Education Items
export async function fetchEducation(): Promise<EducationItem[]> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch education');
    const data = await res.json();
    const education = data.education || [];
    return education.sort((a: EducationItem, b: EducationItem) => a.sort_order - b.sort_order);
  } catch (error) {
    console.error("Failed to fetch education:", error);
    return [];
  }
}

// Create Education Item
export async function createEducation(edu: Omit<EducationItem, "id">): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    const current = data.education || [];
    
    const newItem: EducationItem = {
      ...edu,
      id: crypto.randomUUID()
    };
    current.push(newItem);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'education', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to create education:", error);
    return false;
  }
}

// Update Education Item
export async function updateEducation(id: string, updates: Partial<EducationItem>): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    let current = data.education || [];
    
    current = current.map((e: EducationItem) => e.id === id ? { ...e, ...updates } : e);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'education', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to update education:", error);
    return false;
  }
}

// Delete Education Item
export async function deleteEducation(id: string): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    let current = data.education || [];
    
    current = current.filter((e: EducationItem) => e.id !== id);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'education', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to delete education:", error);
    return false;
  }
}

// Fetch Experience Items
export async function fetchExperience(): Promise<ExperienceItem[]> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch experience');
    const data = await res.json();
    const experience = data.experience || [];
    return experience.sort((a: ExperienceItem, b: ExperienceItem) => a.sort_order - b.sort_order);
  } catch (error) {
    console.error("Failed to fetch experience:", error);
    return [];
  }
}

// Create Experience Item
export async function createExperience(exp: Omit<ExperienceItem, "id">): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    const current = data.experience || [];
    
    const newItem: ExperienceItem = {
      ...exp,
      id: crypto.randomUUID()
    };
    current.push(newItem);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'experience', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to create experience:", error);
    return false;
  }
}

// Update Experience Item
export async function updateExperience(id: string, updates: Partial<ExperienceItem>): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    let current = data.experience || [];
    
    current = current.map((e: ExperienceItem) => e.id === id ? { ...e, ...updates } : e);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'experience', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to update experience:", error);
    return false;
  }
}

// Delete Experience Item
export async function deleteExperience(id: string): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    let current = data.experience || [];
    
    current = current.filter((e: ExperienceItem) => e.id !== id);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'experience', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to delete experience:", error);
    return false;
  }
}

// Fetch Certification Items
export async function fetchCertifications(): Promise<CertificationItem[]> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch certifications');
    const data = await res.json();
    const certifications = data.certifications || [];
    return certifications.sort((a: CertificationItem, b: CertificationItem) => a.sort_order - b.sort_order);
  } catch (error) {
    console.error("Failed to fetch certifications:", error);
    return [];
  }
}

// Create Certification Item
export async function createCertification(cert: Omit<CertificationItem, "id">): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    const current = data.certifications || [];
    
    const newItem: CertificationItem = {
      ...cert,
      id: crypto.randomUUID()
    };
    current.push(newItem);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'certifications', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to create certification:", error);
    return false;
  }
}

// Update Certification Item
export async function updateCertification(id: string, updates: Partial<CertificationItem>): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    let current = data.certifications || [];
    
    current = current.map((c: CertificationItem) => c.id === id ? { ...c, ...updates } : c);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'certifications', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to update certification:", error);
    return false;
  }
}

// Delete Certification Item
export async function deleteCertification(id: string): Promise<boolean> {
  try {
    const res = await fetch('/api/data', { cache: 'no-store' });
    const data = await res.json();
    let current = data.certifications || [];
    
    current = current.filter((c: CertificationItem) => c.id !== id);
    
    const response = await fetch('/api/data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'certifications', payload: current })
    });
    return response.ok;
  } catch (error) {
    console.error("Failed to delete certification:", error);
    return false;
  }
}
