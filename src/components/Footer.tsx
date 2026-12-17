"use client";

import { CANDIDATE_PROFILE } from "@/data/portfolioData";
import { ArrowUp, Code2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-8 bg-[#0b0e15] border-t border-[#334155]/60 text-slate-400 text-xs">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left Info */}
        <div className="flex items-center gap-2 font-mono">
          <Code2 className="w-4 h-4 text-blue-500" />
          <span>
            Designed & Built by <span className="text-white font-medium">{CANDIDATE_PROFILE.name}</span>
          </span>
        </div>

        {/* Middle Note */}
        <p className="text-slate-500 text-center sm:text-left">
          Crafted with Next.js, TypeScript & Tailwind CSS • Sapphire Slate Theme
        </p>

        {/* Right Links & Back to Top */}
        <div className="flex items-center gap-4">
          <a
            href={CANDIDATE_PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={CANDIDATE_PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4 text-blue-400" />
          </a>
          <button
            onClick={scrollToTop}
            className="p-2 rounded bg-[#1d2027] border border-[#334155] text-slate-300 hover:text-white hover:border-blue-500 transition-all ml-2"
            aria-label="Scroll to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
