// Main Page - assembles all cinematic sections
// Fetches content dynamically (from Supabase or falls back to mock data)
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Resume from "@/components/Resume";
import Projects from "@/components/Projects";
import GameSection from "@/components/GameSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getSiteContent, getProjects, getEducation, getExperience, getCertifications } from "@/lib/data";

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // Query all database data concurrently
  const [content, projects, education, experience, certifications] = await Promise.all([
    getSiteContent(),
    getProjects(),
    getEducation(),
    getExperience(),
    getCertifications()
  ]);

  return (
    <main>
      {/* Floating glass navbar with theme switcher */}
      <Navbar />

      {/* Full-screen cinematic hero */}
      <Hero
        title={content.hero_title}
        subtitle={content.hero_subtitle}
        description={content.hero_description}
      />

      {/* About me section with skills and dynamic cards */}
      <About
        title={content.about_title}
        text={content.about_text}
        skills={content.about_skills}
        card1Title={content.about_card1_title}
        card1Text={content.about_card1_text}
        card2Title={content.about_card2_title}
        card2Text={content.about_card2_text}
      />

      {/* Resume section - Education, Experience and Certifications */}
      <Resume
        eduTitle={content.edu_title}
        education={education}
        expTitle={content.exp_title}
        experience={experience}
        certifications={certifications}
      />

      {/* Projects bento grid */}
      <Projects
        title={content.projects_title}
        subtitle={content.projects_subtitle}
        projects={projects}
      />

      {/* Pluggable game section */}
      <GameSection
        title={content.games_title}
        subtitle={content.games_subtitle}
      />

      {/* Contact form */}
      <Contact
        title={content.contact_title}
        subtitle={content.contact_subtitle}
      />

      {/* Footer */}
      <Footer 
        githubUrl={content.social_github}
        twitterUrl={content.social_twitter}
        linkedinUrl={content.social_linkedin}
      />
    </main>
  );
}
