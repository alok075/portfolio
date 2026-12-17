"use client";

import { EDUCATION } from "@/data/portfolioData";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

export default function EducationSection() {
  return (
    <section id="education" className="py-20 border-b border-[#334155]/40 scroll-mt-16">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <GraduationCap className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider">
              Academic Background
            </h2>
            <p className="text-2xl font-bold text-white tracking-tight">
              Education Timeline
            </p>
          </div>
        </div>

        {/* Education Timeline Cards */}
        <div className="relative border-l border-[#334155] ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-8">
          {EDUCATION.map((edu, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#10131a] border-2 border-blue-500 group-hover:bg-blue-600 transition-colors" />

              {/* Content Box */}
              <div className="bg-[#1d2027] border border-[#334155] hover:border-blue-500/60 rounded-lg p-6 transition-all shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                    {edu.degree}
                  </h3>
                  <div className="flex items-center gap-2 font-mono text-xs text-slate-400 shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>{edu.period}</span>
                    {edu.status && (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-semibold">
                        {edu.status}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-sm font-medium text-slate-300 mb-3 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{edu.institution}</span>
                  {edu.score && (
                    <span className="ml-2 text-xs font-mono px-2 py-0.5 rounded bg-[#10131a] border border-[#334155] text-blue-400">
                      Score: {edu.score}
                    </span>
                  )}
                </div>

                {edu.details && (
                  <p className="text-xs text-slate-400 leading-relaxed border-t border-[#334155]/60 pt-3 mt-2">
                    {edu.details}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
