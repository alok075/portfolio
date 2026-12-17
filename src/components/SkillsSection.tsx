"use client";

import { SKILL_GROUPS } from "@/data/portfolioData";
import { Cpu, Terminal, Database, Wrench, BookOpen } from "lucide-react";

export default function SkillsSection() {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Programming":
        return <Terminal className="w-4 h-4 text-blue-400" />;
      case "Web Technologies":
        return <Cpu className="w-4 h-4 text-blue-400" />;
      case "Database":
        return <Database className="w-4 h-4 text-blue-400" />;
      case "Tools & Technologies":
        return <Wrench className="w-4 h-4 text-blue-400" />;
      case "Core Concepts":
        return <BookOpen className="w-4 h-4 text-blue-400" />;
      default:
        return <Cpu className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 border-b border-[#334155]/40 scroll-mt-16">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider">
              Technical Skills
            </h2>
            <p className="text-2xl font-bold text-white tracking-tight">
              Tools & Technologies
            </p>
          </div>
        </div>

        {/* Grid of Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="bg-[#1d2027] border border-[#334155] rounded-lg p-6 hover:border-blue-500/60 transition-all duration-300 group shadow-sm hover:shadow-blue-500/5"
            >
              <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#334155]/60">
                {getCategoryIcon(group.category)}
                <h3 className="text-sm font-semibold text-white font-mono tracking-tight group-hover:text-blue-300 transition-colors">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-3 py-1.5 rounded bg-[#10131a] border border-[#334155] text-slate-300 hover:text-white hover:border-blue-500/60 hover:bg-blue-600/10 transition-all"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
