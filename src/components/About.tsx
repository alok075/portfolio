"use client";

import { ABOUT_TEXT } from "@/data/portfolioData";
import { User, Code, CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Full-Stack Web Development with React, Node.js, Express & MongoDB",
    "Strong foundation in Java programming & Data Structures",
    "Experience building RESTful APIs & JWT Authentication",
    "Practical AI application development & speech interface integration",
    "Pursuing B.Tech CS at Babu Banarsi Das University (2022–2026)",
  ];

  return (
    <section id="about" className="py-20 border-b border-[#334155]/40 scroll-mt-16">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider">
              About Me
            </h2>
            <p className="text-2xl font-bold text-white tracking-tight">
              Passionate CS Student & Developer
            </p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bio Card */}
          <div className="lg:col-span-7 bg-[#1d2027] border border-[#334155] rounded-lg p-6 sm:p-8 space-y-4 hover:border-blue-500/50 transition-colors">
            <p className="text-slate-300 leading-relaxed text-base sm:text-lg">
              {ABOUT_TEXT.paragraph1}
            </p>
            <p className="text-slate-300 leading-relaxed text-base">
              {ABOUT_TEXT.paragraph2}
            </p>

            <div className="pt-4 border-t border-[#334155]/60 grid grid-cols-2 gap-4 text-xs font-mono">
              <div>
                <span className="text-slate-500 block">Degree</span>
                <span className="text-white font-medium">B.Tech CS (2022–2026)</span>
              </div>
              <div>
                <span className="text-slate-500 block">Location</span>
                <span className="text-white font-medium">Lucknow, India</span>
              </div>
              <div>
                <span className="text-slate-500 block">Focus</span>
                <span className="text-white font-medium">Full Stack & AI Apps</span>
              </div>
              <div>
                <span className="text-slate-500 block">Core Language</span>
                <span className="text-white font-medium">Java & JavaScript</span>
              </div>
            </div>
          </div>

          {/* Highlights & Strengths */}
          <div className="lg:col-span-5 bg-[#161922] border border-[#334155] rounded-lg p-6 sm:p-8 space-y-4">
            <h3 className="text-sm font-mono text-white font-semibold uppercase tracking-wider flex items-center gap-2">
              <Code className="w-4 h-4 text-blue-400" />
              Technical Focus Areas
            </h3>

            <ul className="space-y-3 text-sm text-slate-300">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
