"use client";

import { CANDIDATE_PROFILE } from "@/data/portfolioData";
import {
  ArrowDownRight,
  FileText,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";

export default function Hero() {
  const hasResumeFile = Boolean(
    CANDIDATE_PROFILE.resumeUrl && CANDIDATE_PROFILE.resumeUrl !== "#contact"
  );
  const resumeHref = hasResumeFile
    ? CANDIDATE_PROFILE.resumeUrl
    : `mailto:${CANDIDATE_PROFILE.email}?subject=Resume%20Request`;

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden border-b border-[#334155]/40">
      {/* Background ambient sapphire glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <div className="space-y-6">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-300 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{CANDIDATE_PROFILE.status}</span>
            <span className="text-slate-600">•</span>
            <span className="flex items-center gap-1 text-slate-400">
              <MapPin className="w-3 h-3" />
              Lucknow, UP
            </span>
          </div>

          {/* Main Name & Role Subheading */}
          <div>
            <h1 className="text-xl sm:text-2xl font-mono text-blue-400 font-medium tracking-tight mb-2 flex items-center gap-2">
              <span>Hi, I&apos;m {CANDIDATE_PROFILE.name}</span>
              <Sparkles className="w-4 h-4 text-blue-400" />
            </h1>

            <p className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.15]">
              {CANDIDATE_PROFILE.headline}
            </p>
          </div>

          {/* Supporting Bio */}
          <p className="max-w-2xl text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
            {CANDIDATE_PROFILE.supportingText}
          </p>

          {/* Quick Stack Badges */}
          <div className="pt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <span className="text-slate-500">Focused Stack:</span>
            {["Java", "React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "AI APIs"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded bg-[#1d2027] border border-[#334155] text-slate-300"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* Action CTAs */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            {/* View Projects Primary CTA */}
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded border border-blue-500 transition-all shadow-md shadow-blue-600/20 active:scale-95"
            >
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            {/* Contact Me Secondary CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-200 bg-[#1d2027] hover:bg-[#272a31] rounded border border-[#334155] hover:border-blue-500/60 transition-all active:scale-95"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>Contact Me</span>
            </a>

            {/* Resume CTA */}
            <a
              href={resumeHref}
              target={hasResumeFile ? "_blank" : undefined}
              rel={hasResumeFile ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-300 bg-slate-900/60 hover:bg-slate-800/80 rounded border border-slate-700/60 hover:text-white transition-all"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>{hasResumeFile ? "Download Resume" : "Request Resume"}</span>
            </a>

            {/* GitHub Social */}
            <a
              href={CANDIDATE_PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-slate-400 hover:text-white bg-[#1d2027] hover:bg-slate-800 rounded border border-[#334155] transition-all"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            {/* LinkedIn Social */}
            <a
              href={CANDIDATE_PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 text-slate-400 hover:text-white bg-[#1d2027] hover:bg-slate-800 rounded border border-[#334155] transition-all"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-400" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
