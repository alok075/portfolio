"use client";

import { ADDITIONAL_PROJECTS } from "@/data/portfolioData";
import { FolderGit2, ExternalLink, AlertCircle, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";

export default function AdditionalProjects() {
  return (
    <section className="py-20 border-b border-[#334155]/40">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <FolderGit2 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider">
              More Projects
            </h2>
            <p className="text-2xl font-bold text-white tracking-tight">
              Full Stack & Web Applications
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ADDITIONAL_PROJECTS.map((proj) => (
            <div
              key={proj.id}
              className="bg-[#1d2027] border border-[#334155] hover:border-blue-500/60 rounded-lg p-6 flex flex-col justify-between transition-all duration-300 group shadow-md"
            >
              <div className="space-y-5">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-blue-400 font-semibold block mb-1">
                      {proj.category}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                      {proj.title}
                    </h3>
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-2 shrink-0">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-slate-400 hover:text-white bg-[#10131a] rounded border border-[#334155] transition-colors"
                        title="GitHub Repo"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-slate-400 hover:text-white bg-[#10131a] rounded border border-[#334155] transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">
                  {proj.tagline}
                </p>

                {/* Problem -> Solution Mini Blocks */}
                <div className="space-y-3 pt-2">
                  <div className="bg-[#10131a] border border-[#334155] rounded p-3 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-rose-400 font-mono font-medium">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>Problem:</span>
                    </div>
                    <p className="text-slate-300">{proj.problem}</p>
                  </div>

                  <div className="bg-[#10131a] border border-blue-500/30 rounded p-3 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-blue-400 font-mono font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Solution:</span>
                    </div>
                    <p className="text-slate-300">{proj.solution}</p>
                  </div>
                </div>

                {/* Key Features Bullet List */}
                <div className="space-y-1.5 pt-1">
                  <span className="text-xs font-mono text-slate-400 block font-medium">
                    Key Features:
                  </span>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {proj.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tech Stack Footer Badges */}
              <div className="pt-5 mt-6 border-t border-[#334155]/60 flex flex-wrap gap-1.5">
                {proj.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#10131a] border border-[#334155] text-slate-300"
                  >
                    {tech}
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
