"use client";

import { motion } from "motion/react";
import { useRef } from "react";
import SectionHeader from "@/components/common/SectionHeader";
import SectionParallax from "@/components/common/SectionParallax";

const skillCategories = [
  {
    title: "Backend & Languages",
    description: "Core programming languages and backend frameworks",
    items: [
      { name: "C#", icon: "devicon-csharp-plain" },
      { name: ".Net", icon: "devicon-dotnetcore-plain" },
      { name: "TypeScript", icon: "devicon-typescript-plain" },
      { name: "JavaScript", icon: "devicon-javascript-plain" },
      { name: "Node.js", icon: "devicon-nodejs-plain-wordmark" },
    ],
  },
  {
    title: "Frontend & UI",
    description: "Modern web application frameworks and user interfaces",
    items: [
      { name: "React", icon: "devicon-react-original" },
      { name: "Next.js", icon: "devicon-nextjs-line" },
      { name: "Blazor", icon: "devicon-blazor-original" },
      { name: "HTML5", icon: "devicon-html5-plain" },
      { name: "CSS3", icon: "devicon-css3-plain" },
      { name: "Bootstrap", icon: "devicon-bootstrap-plain" },
      { name: "JQuery", icon: "devicon-jquery-plain" },
    ],
  },
  {
    title: "Databases & APIs",
    description: "Data persistence, object-relational mapping, and query languages",
    items: [
      { name: "MSSQL Server", icon: "devicon-microsoftsqlserver-plain" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
      { name: "MongoDB", icon: "devicon-mongodb-plain" },
      { name: "GraphQL", icon: "devicon-graphql-plain" },
      { name: "Entity Framework", icon: "devicon-entityframeworkcore-plain" },
      { name: "JSON", icon: "devicon-json-plain" },
    ],
  },
  {
    title: "Cloud & Developer Tools",
    description: "Infrastructure, containers, version control, and collaboration",
    items: [
      { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark" },
      { name: "Docker", icon: "devicon-docker-plain" },
      { name: "Git", icon: "devicon-git-plain" },
      { name: "Postman", icon: "devicon-postman-plain" },
      { name: "Figma", icon: "devicon-figma-plain" },
      { name: "Jira", icon: "devicon-jira-plain" },
    ],
  },
];

function SkillPill({ skill }: { skill: { name: string; icon: string } }) {
  return (
    <div
      className="relative flex items-center gap-2.5 px-3.5 py-2 rounded-xl
                 bg-background/80 dark:bg-background/50 border border-border/70
                 cursor-default select-none shadow-xs shadow-black/5"
    >
      <i
        className={`${skill.icon} text-lg`}
        style={{
          lineHeight: 1,
        }}
      />
      <span className="text-xs font-semibold text-foreground whitespace-nowrap">
        {skill.name}
      </span>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="portfolio-section relative py-28 px-6 bg-surface overflow-hidden"
    >
      <SectionParallax
        targetRef={sectionRef}
        first={{
          className:
            "absolute top-[5%] left-[8%] w-72 h-72 rounded-full bg-accent/6 blur-3xl pointer-events-none",
          y: [0, -70],
        }}
        second={{
          className:
            "absolute bottom-[5%] right-[8%] w-72 h-72 rounded-full bg-accent/6 blur-3xl pointer-events-none",
          y: [0, 70],
        }}
      />

      {/* Grain texture */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-overlay pointer-events-none bg-noise" />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Technical Stack"
          titlePrefix="Skills &"
          titleItalic="Technologies"
          subtitle="A categorized overview of the languages, frameworks, cloud services, and engineering tools I work with."
        />

        {/* Categorized Skill Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="design-surface p-6 md:p-7 rounded-2xl border border-border/80 dark:border-border/50 bg-surface/95 dark:bg-surface/40 backdrop-blur-xl shadow-md shadow-black/5 dark:shadow-black/25 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-bold text-foreground tracking-tight flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    {category.title}
                  </h3>
                  <span className="rounded border border-border/70 bg-background px-2 py-0.5 font-mono text-xs font-semibold text-foreground/75">
                    {category.items.length} Techs
                  </span>
                </div>
                <p className="text-xs text-foreground/70 mb-5 leading-relaxed">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <SkillPill key={item.name} skill={item} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
