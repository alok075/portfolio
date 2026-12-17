"use client";

import { SOFT_SKILLS } from "@/data/portfolioData";
import { MessageSquare, Users, Zap, ShieldCheck } from "lucide-react";

export default function SoftSkills() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Problem Solving":
        return <Zap className="w-4 h-4 text-blue-400" />;
      case "Communication":
        return <MessageSquare className="w-4 h-4 text-blue-400" />;
      case "Leadership":
        return <Users className="w-4 h-4 text-blue-400" />;
      case "Adaptability":
        return <ShieldCheck className="w-4 h-4 text-blue-400" />;
      default:
        return <Zap className="w-4 h-4 text-blue-400" />;
    }
  };

  return (
    <section className="py-20 border-b border-[#334155]/40">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
            Professional Attributes
          </h2>
          <p className="text-2xl font-bold text-white tracking-tight">
            Soft Skills & Engineering Mindset
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOFT_SKILLS.map((skill) => (
            <div
              key={skill.name}
              className="bg-[#1d2027] border border-[#334155] hover:border-blue-500/60 rounded-lg p-5 transition-all text-center group"
            >
              <div className="w-10 h-10 rounded-full bg-[#10131a] border border-[#334155] flex items-center justify-center mx-auto mb-3 group-hover:border-blue-500 group-hover:scale-110 transition-all">
                {getIcon(skill.name)}
              </div>
              <h3 className="text-base font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">
                {skill.name}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
