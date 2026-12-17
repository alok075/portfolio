"use client";

import { FEATURED_PROJECT } from "@/data/portfolioData";
import {
  Sparkles,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  ListChecks,
  Layers,
  Star,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";

export default function FeaturedProject() {
  const project = FEATURED_PROJECT;

  return (
    <section id="projects" className="py-20 border-b border-[#334155]/40 scroll-mt-16">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        {/* Section Title */}
        <div className="flex items-center gap-3 mb-10">
          <div className="w-8 h-8 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Star className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider">
              Featured Project
            </h2>
            <p className="text-2xl font-bold text-white tracking-tight">
              AI & Full-Stack Showcase
            </p>
          </div>
        </div>

        {/* Featured Card */}
        <div className="bg-[#1d2027] border border-[#334155] hover:border-blue-500/70 rounded-xl overflow-hidden transition-all duration-300 shadow-xl shadow-black/40">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-blue-950/60 via-[#1d2027] to-[#161922] p-6 sm:p-8 border-b border-[#334155]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.category}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {project.title}
              </h3>
              <p className="text-slate-300 text-sm mt-1 max-w-2xl">
                {project.tagline}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 shrink-0">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium text-slate-200 bg-[#10131a] hover:bg-slate-800 rounded border border-[#334155] hover:border-blue-500/60 transition-all"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium text-white bg-blue-600 hover:bg-blue-500 rounded border border-blue-500 transition-all shadow-md shadow-blue-600/20"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          </div>

          {/* Structured Details Layout */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Problem Box */}
              <div className="bg-[#10131a] border border-[#334155] rounded-lg p-5 space-y-2">
                <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-semibold">
                  <AlertCircle className="w-4 h-4" />
                  <span>PROBLEM STATEMENT</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* Solution Box */}
              <div className="bg-[#10131a] border border-blue-500/30 rounded-lg p-5 space-y-2">
                <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>THE SOLUTION</span>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Features */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white font-mono text-xs font-semibold tracking-wider uppercase">
                <ListChecks className="w-4 h-4 text-blue-400" />
                <span>Key Application Features</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {project.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded bg-[#161922] border border-[#334155]/60 text-xs text-slate-300"
                  >
                    <span className="text-blue-400 font-mono font-bold">•</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Badges */}
            <div className="pt-4 border-t border-[#334155]/60 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 mr-2">
                  <Layers className="w-3.5 h-3.5 text-blue-400" />
                  Tech Stack:
                </span>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-xs px-3 py-1 rounded bg-[#10131a] border border-[#334155] text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
