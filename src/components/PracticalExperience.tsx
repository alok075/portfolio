"use client";

import { PRACTICAL_EXPERIENCE, GENAI_SIMULATION } from "@/data/portfolioData";
import { Briefcase, Code, Sparkles, Brain, CheckCircle2 } from "lucide-react";

export default function PracticalExperience() {
  return (
    <section id="experience" className="py-20 border-b border-[#334155]/40 scroll-mt-16">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Briefcase className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider">
              Experience & Learning
            </h2>
            <p className="text-2xl font-bold text-white tracking-tight">
              Practical Development & Applied AI
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Practical Experience List */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Code className="w-4 h-4 text-blue-400" />
              Hands-On Technical Expertise
            </h3>

            {PRACTICAL_EXPERIENCE.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#1d2027] border border-[#334155] hover:border-blue-500/50 rounded-lg p-5 transition-all group"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-base font-bold text-white group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h4>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-blue-600/10 text-blue-400 border border-blue-500/30 shrink-0">
                    Practical Build
                  </span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-3">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#10131a] border border-[#334155] text-slate-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* AI / GenAI Simulation Spotlight */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              AI & GenAI Specialization
            </h3>

            <div className="bg-[#1d2027] border border-blue-500/40 rounded-lg p-6 space-y-5 relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 p-3 bg-blue-600/10 rounded-bl-lg text-blue-400 border-b border-l border-blue-500/30">
                <Brain className="w-5 h-5" />
              </div>

              <div>
                <span className="font-mono text-xs text-blue-400 block font-semibold mb-1">
                  Job Simulation • {GENAI_SIMULATION.date}
                </span>
                <h4 className="text-lg font-bold text-white tracking-tight">
                  {GENAI_SIMULATION.title}
                </h4>
                <p className="text-slate-400 text-xs mt-1">
                  Issued by {GENAI_SIMULATION.issuer}
                </p>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                Applied generative AI tools and analytical methods to execute data-driven problem solving and strategic model implementation.
              </p>

              <div className="space-y-2 pt-2 border-t border-[#334155]/60">
                <span className="text-xs font-mono text-slate-400 block font-medium">
                  Simulation Modules & Skills:
                </span>
                <div className="space-y-2">
                  {GENAI_SIMULATION.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-xs font-mono text-slate-400 bg-[#10131a] p-3 rounded border border-[#334155]">
                <span className="text-blue-400 font-semibold">Note:</span> Directly complements hands-on AI project work like the <a href="#projects" className="underline hover:text-white">AI Pronunciation Coach</a>.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
