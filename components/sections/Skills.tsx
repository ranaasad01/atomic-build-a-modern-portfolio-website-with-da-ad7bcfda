"use client";

import { useRef, useEffect, useState } from "react";
import { skillCategories } from "@/lib/data/skills";

const categoryColors: Record<string, { pill: string; header: string; dot: string }> = {
  Frontend: {
    pill: "bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30",
    header: "text-indigo-500",
    dot: "bg-indigo-500",
  },
  Backend: {
    pill: "bg-violet-100 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-500/30",
    header: "text-violet-500",
    dot: "bg-violet-500",
  },
  "DevOps & Cloud": {
    pill: "bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30",
    header: "text-blue-500",
    dot: "bg-blue-500",
  },
  "Tools & Other": {
    pill: "bg-emerald-100 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30",
    header: "text-emerald-500",
    dot: "bg-emerald-500",
  },
};

function getTransition(delay: number) {
  return "opacity 0.6s ease " + delay + "s, transform 0.6s ease " + delay + "s";
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 bg-slate-50 dark:bg-slate-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-mesh opacity-30 dark:opacity-60" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(30px)",
            transition: getTransition(0),
          }}
        >
          <p className="text-indigo-500 dark:text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-3">
            What I work with
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full mx-auto mb-6" />
          <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400">
            A curated collection of technologies and tools I use to build modern, scalable applications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, catIndex) => {
            const colors = categoryColors[category.category] || categoryColors["Frontend"];
            return (
              <div
                key={category.category}
                className="bg-white dark:bg-slate-900/80 rounded-2xl p-6 border border-slate-200 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-shadow duration-300"
                style={{
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0px)" : "translateY(40px)",
                  transition: getTransition(0.1 + catIndex * 0.1),
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={"w-2 h-2 rounded-full " + colors.dot} />
                  <h3 className={"font-bold text-base " + colors.header}>
                    {category.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skill.name}
                      className={"px-3 py-1.5 rounded-lg text-xs font-medium " + colors.pill}
                      style={{
                        opacity: visible ? 1 : 0,
                        transition: "opacity 0.4s ease " + (0.2 + catIndex * 0.1 + skillIndex * 0.05) + "s",
                      }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Proficiency bars */}
        <div
          className="mt-16 bg-white dark:bg-slate-900/80 rounded-2xl p-8 border border-slate-200 dark:border-slate-700/50 shadow-sm"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(30px)",
            transition: getTransition(0.5),
          }}
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Core Proficiencies</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { name: "React / Next.js", level: 95 },
              { name: "TypeScript", level: 92 },
              { name: "Node.js / APIs", level: 88 },
              { name: "PostgreSQL / Databases", level: 85 },
              { name: "UI/UX & Tailwind CSS", level: 90 },
              { name: "DevOps / Cloud (AWS)", level: 78 },
            ].map((skill, i) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{skill.name}</span>
                  <span className="text-sm font-semibold text-indigo-500">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-1000"
                    style={{
                      width: visible ? skill.level + "%" : "0%",
                      transitionDelay: (0.6 + i * 0.1) + "s",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
