// Resume Section - Structured Education, Experience, and Certifications timeline
// Clean, minimalist layout with high contrast between headers and details
"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Briefcase, Award } from "lucide-react";
import { EducationItem, ExperienceItem, CertificationItem } from "@/lib/types";

interface ResumeProps {
  eduTitle: string;
  education: EducationItem[];
  expTitle: string;
  experience: ExperienceItem[];
  certifications: CertificationItem[];
}

export default function Resume({ eduTitle, education, expTitle, experience, certifications }: ResumeProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="resume" className="py-24 md:py-32 px-6 relative border-t" style={{ background: "color-mix(in srgb, var(--theme-surface) 92%, transparent)", borderColor: "color-mix(in srgb, var(--theme-outline-variant) 20%, transparent)" }}>
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Experience Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="flex items-center gap-4 mb-12">
              <div className="p-3 rounded-2xl" style={{ background: "color-mix(in srgb, var(--theme-primary) 15%, transparent)", color: "var(--theme-primary)" }}>
                <Briefcase size={28} strokeWidth={1.5} />
              </div>
              <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight uppercase" style={{ color: "var(--theme-on-background)" }}>
                {expTitle}
              </h2>
            </div>
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: "linear-gradient(to bottom, var(--theme-primary), transparent)" }}></div>
              {experience.map((item, idx) => (
                <div key={item.id || idx} className="mb-6 last:mb-0">
                  <h4 className="text-lg font-bold" style={{ color: "var(--theme-on-surface)" }}>{item.role}</h4>
                  <p className="text-sm font-medium mb-2" style={{ color: "var(--theme-primary)" }}>{item.company} | {item.duration}</p>
                  <p className="text-sm font-light leading-relaxed opacity-80 whitespace-pre-line" style={{ color: "var(--theme-on-surface-variant)" }}>{item.description}</p>
                </div>
              ))}
              {experience.length === 0 && (
                <p className="text-sm opacity-55" style={{ color: "var(--text-muted)" }}>No experience details added yet.</p>
              )}
            </div>
          </motion.div>

          {/* Education & Certifications Column */}
          <div className="space-y-16">
            
            {/* Education Box */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-12">
                <div className="p-3 rounded-2xl" style={{ background: "color-mix(in srgb, var(--theme-tertiary) 15%, transparent)", color: "var(--theme-tertiary)" }}>
                  <GraduationCap size={28} strokeWidth={1.5} />
                </div>
                <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight uppercase" style={{ color: "var(--theme-on-background)" }}>
                  {eduTitle}
                </h2>
              </div>
              <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full" style={{ background: "linear-gradient(to bottom, var(--theme-tertiary), transparent)" }}></div>
                {education.map((item, idx) => (
                  <div key={item.id || idx} className="mb-6 last:mb-0">
                    <h4 className="text-lg font-bold" style={{ color: "var(--theme-on-surface)" }}>{item.degree}</h4>
                    <p className="text-sm font-medium mb-2" style={{ color: "var(--theme-tertiary)" }}>{item.institution} | {item.duration}</p>
                    <p className="text-sm font-light leading-relaxed opacity-80 whitespace-pre-line" style={{ color: "var(--theme-on-surface-variant)" }}>{item.description}</p>
                  </div>
                ))}
                {education.length === 0 && (
                  <p className="text-sm opacity-55" style={{ color: "var(--text-muted)" }}>No education details added yet.</p>
                )}
              </div>
            </motion.div>

            {/* Certifications Box */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="flex items-center gap-4 mb-12">
                <div className="p-3 rounded-2xl" style={{ background: "color-mix(in srgb, var(--theme-secondary) 15%, transparent)", color: "var(--theme-secondary)" }}>
                  <Award size={28} strokeWidth={1.5} />
                </div>
                <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight uppercase" style={{ color: "var(--theme-on-background)" }}>
                  Certifications
                </h2>
              </div>
              <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full" style={{ background: "linear-gradient(to bottom, var(--theme-secondary), transparent)" }}></div>
                <div className="space-y-6">
                  {certifications.map((item, idx) => (
                    <div key={item.id || idx} className="last:mb-0">
                      {item.url && item.url !== "#" ? (
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="hover:underline inline-block group">
                          <h4 className="text-lg font-bold group-hover:text-[var(--theme-primary)] transition-colors" style={{ color: "var(--theme-on-surface)" }}>
                            {item.title}
                          </h4>
                        </a>
                      ) : (
                        <h4 className="text-lg font-bold" style={{ color: "var(--theme-on-surface)" }}>
                          {item.title}
                        </h4>
                      )}
                      <p className="text-sm font-medium" style={{ color: "var(--theme-secondary)" }}>{item.issuer} | {item.date}</p>
                    </div>
                  ))}
                  {certifications.length === 0 && (
                    <p className="text-sm opacity-55" style={{ color: "var(--text-muted)" }}>No certifications added yet.</p>
                  )}
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
