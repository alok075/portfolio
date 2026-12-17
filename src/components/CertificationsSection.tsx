"use client";

import { CERTIFICATIONS } from "@/data/portfolioData";
import { Award, Calendar, CheckCircle2 } from "lucide-react";

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 border-b border-[#334155]/40 scroll-mt-16">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider">
              Verified Credentials
            </h2>
            <p className="text-2xl font-bold text-white tracking-tight">
              Certifications & Simulations
            </p>
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <div
              key={idx}
              className="bg-[#1d2027] border border-[#334155] hover:border-blue-500/60 rounded-lg p-6 transition-all duration-300 flex flex-col justify-between group shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs text-blue-400 block mb-1">
                      {cert.issuer} Verified
                    </span>
                    <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                      {cert.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400 shrink-0 bg-[#10131a] px-2.5 py-1 rounded border border-[#334155]">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-[#334155]/60">
                  <span className="text-xs font-mono text-slate-400 block font-medium">
                    Covered Modules & Competencies:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {cert.modules.map((mod, mIdx) => (
                      <div key={mIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
