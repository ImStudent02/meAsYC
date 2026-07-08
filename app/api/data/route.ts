// Server-side API handler for /api/data.
// Handles GET (reading content/projects/education/experience/certifications)
// and POST (updating content/projects/education/experience/certifications).
// Automatically interfaces with Supabase (if configured) or local data.json.
import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { getSiteContent, getProjects, getEducation, getExperience, getCertifications } from '@/lib/data';

const dataFilePath = path.join(process.cwd(), 'content', 'data.json');

export const dynamic = 'force-dynamic';

// GET Handler: Retrieve current site content, projects, education, experience, and certifications
export async function GET() {
  try {
    // If Supabase is active, fetch from the database
    if (isSupabaseConfigured()) {
      const content = await getSiteContent();
      const projects = await getProjects();
      const education = await getEducation();
      const experience = await getExperience();
      const certifications = await getCertifications();
      return NextResponse.json({ content, projects, education, experience, certifications });
    }

    // Fallback: Read local data.json file and dynamically parse legacy strings if list keys are missing
    const content = await getSiteContent();
    const projects = await getProjects();
    const education = await getEducation();
    const experience = await getExperience();
    const certifications = await getCertifications();
    return NextResponse.json({ content, projects, education, experience, certifications });
  } catch (error) {
    console.error('Error fetching data in GET /api/data:', error);
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

// POST Handler: Save content, projects, education, experience, or certifications updates
export async function POST(request: Request) {
  try {
    // 1. Authenticate with cookies
    const cookiesArr = request.headers.get('cookie') || '';
    if (!cookiesArr.includes('admin_token=authenticated')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // 2. Parse request payload
    const updates = await request.json();

    // 3. Database routing branch
    if (isSupabaseConfigured()) {
      if (updates.type === 'content') {
        // Map the payload object into an array of { section_key, content_value } rows to upsert
        const upsertData = Object.entries(updates.payload).map(([key, val]) => ({
          section_key: key,
          content_value: val,
          updated_at: new Date().toISOString()
        }));

        // Execute upsert query on Supabase site_content table
        const { error } = await supabase
          .from("site_content")
          .upsert(upsertData, { onConflict: "section_key" });

        if (error) throw new Error(`Supabase site_content upsert error: ${error.message}`);

      } else if (updates.type === 'projects') {
        // Truncate current projects table and insert new sorted list
        const { error: deleteError } = await supabase
          .from("projects")
          .delete()
          .not("id", "is", null);

        if (deleteError) throw new Error(`Supabase projects clear error: ${deleteError.message}`);

        const projectsToInsert = (updates.payload || []).map((p: any) => ({
          id: p.id && p.id.length > 10 ? p.id : undefined,
          title: p.title,
          description: p.description || "",
          image_url: p.image_url || "",
          project_url: p.project_url || "",
          tags: p.tags || "",
          sort_order: p.sort_order || 0
        }));

        if (projectsToInsert.length > 0) {
          const { error: insertError } = await supabase
            .from("projects")
            .insert(projectsToInsert);

          if (insertError) throw new Error(`Supabase projects insert error: ${insertError.message}`);
        }
      } else if (updates.type === 'education') {
        // Truncate current education table and insert new sorted list
        const { error: deleteError } = await supabase
          .from("education")
          .delete()
          .not("id", "is", null);

        if (deleteError) throw new Error(`Supabase education clear error: ${deleteError.message}`);

        const eduToInsert = (updates.payload || []).map((e: any) => ({
          id: e.id && e.id.length > 10 ? e.id : undefined,
          degree: e.degree,
          institution: e.institution,
          duration: e.duration,
          description: e.description || "",
          sort_order: e.sort_order || 0
        }));

        if (eduToInsert.length > 0) {
          const { error: insertError } = await supabase
            .from("education")
            .insert(eduToInsert);

          if (insertError) throw new Error(`Supabase education insert error: ${insertError.message}`);
        }
      } else if (updates.type === 'experience') {
        // Truncate current experience table and insert new sorted list
        const { error: deleteError } = await supabase
          .from("experience")
          .delete()
          .not("id", "is", null);

        if (deleteError) throw new Error(`Supabase experience clear error: ${deleteError.message}`);

        const expToInsert = (updates.payload || []).map((e: any) => ({
          id: e.id && e.id.length > 10 ? e.id : undefined,
          role: e.role,
          company: e.company,
          duration: e.duration,
          description: e.description || "",
          sort_order: e.sort_order || 0
        }));

        if (expToInsert.length > 0) {
          const { error: insertError } = await supabase
            .from("experience")
            .insert(expToInsert);

          if (insertError) throw new Error(`Supabase experience insert error: ${insertError.message}`);
        }
      } else if (updates.type === 'certifications') {
        // Truncate current certifications table and insert new sorted list
        const { error: deleteError } = await supabase
          .from("certifications")
          .delete()
          .not("id", "is", null);

        if (deleteError) throw new Error(`Supabase certifications clear error: ${deleteError.message}`);

        const certToInsert = (updates.payload || []).map((c: any) => ({
          id: c.id && c.id.length > 10 ? c.id : undefined,
          title: c.title,
          issuer: c.issuer,
          date: c.date,
          url: c.url || "",
          sort_order: c.sort_order || 0
        }));

        if (certToInsert.length > 0) {
          const { error: insertError } = await supabase
            .from("certifications")
            .insert(certToInsert);

          if (insertError) throw new Error(`Supabase certifications insert error: ${insertError.message}`);
        }
      }

      // Fetch refreshed database snapshots and return them
      const content = await getSiteContent();
      const projects = await getProjects();
      const education = await getEducation();
      const experience = await getExperience();
      const certifications = await getCertifications();
      return NextResponse.json({ success: true, data: { content, projects, education, experience, certifications } });

    } else {
      // 4. Fallback: Save to local data.json file
      let fileData: any = { content: {}, projects: [], education: [], experience: [], certifications: [] };
      
      try {
        const fileContents = await fs.readFile(dataFilePath, 'utf8');
        fileData = JSON.parse(fileContents);
      } catch (err) {
        console.warn("Local data.json not found, initializing empty structure:", err);
      }

      // Ensure lists structure is initialized in the local file
      if (!fileData.education) fileData.education = await getEducation();
      if (!fileData.experience) fileData.experience = await getExperience();
      if (!fileData.certifications) fileData.certifications = await getCertifications();
      
      if (updates.type === 'content') {
        fileData.content = { ...fileData.content, ...updates.payload };
      } else if (updates.type === 'projects') {
        fileData.projects = updates.payload;
      } else if (updates.type === 'education') {
        fileData.education = updates.payload;
      } else if (updates.type === 'experience') {
        fileData.experience = updates.payload;
      } else if (updates.type === 'certifications') {
        fileData.certifications = updates.payload;
      }
      
      await fs.writeFile(dataFilePath, JSON.stringify(fileData, null, 2), 'utf8');
      return NextResponse.json({ success: true, data: fileData });
    }
  } catch (error: any) {
    console.error('Error saving data in POST /api/data:', error);
    return NextResponse.json({ error: error.message || 'Failed to save data' }, { status: 500 });
  }
}
