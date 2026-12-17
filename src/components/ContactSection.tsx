"use client";

import { useState } from "react";
import { CANDIDATE_PROFILE } from "@/data/portfolioData";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons/SocialIcons";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const buildMailtoUrl = () => {
    const subject = `Portfolio Inquiry from ${formData.name.trim() || "Visitor"}`;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      "",
      formData.message.trim(),
    ].join("\n");

    return `mailto:${CANDIDATE_PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    const mailtoUrl = buildMailtoUrl();
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-20 border-b border-[#334155]/40 scroll-mt-16">
      <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
                Get In Touch
              </h2>
              <p className="text-3xl font-bold text-white tracking-tight">
                Let’s build something meaningful together.
              </p>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                I am actively seeking entry-level Software Developer, Full Stack Web Developer, or AI Application roles. Feel free to reach out via email or phone!
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Email */}
              <a
                href={`mailto:${CANDIDATE_PROFILE.email}`}
                className="flex items-center gap-4 p-4 rounded-lg bg-[#1d2027] border border-[#334155] hover:border-blue-500/60 transition-all group"
              >
                <div className="w-10 h-10 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-500 block">Direct Email</span>
                  <span className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                    {CANDIDATE_PROFILE.email}
                  </span>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${CANDIDATE_PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-4 p-4 rounded-lg bg-[#1d2027] border border-[#334155] hover:border-blue-500/60 transition-all group"
              >
                <div className="w-10 h-10 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-500 block">Phone</span>
                  <span className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                    {CANDIDATE_PROFILE.phone}
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-lg bg-[#1d2027] border border-[#334155]">
                <div className="w-10 h-10 rounded bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-mono text-slate-500 block">Location</span>
                  <span className="text-sm font-semibold text-white">
                    {CANDIDATE_PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={CANDIDATE_PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 p-3 text-xs font-mono text-slate-300 bg-[#1d2027] hover:bg-slate-800 rounded border border-[#334155] hover:text-white transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>

              <a
                href={CANDIDATE_PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 p-3 text-xs font-mono text-slate-300 bg-[#1d2027] hover:bg-slate-800 rounded border border-[#334155] hover:text-white transition-all"
              >
                <LinkedinIcon className="w-4 h-4 text-blue-400" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="lg:col-span-7 bg-[#1d2027] border border-[#334155] rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white tracking-tight">
                Send a Message
              </h3>
              <p className="text-slate-400 text-xs mt-1">
                Whether you have an internship opportunity, job inquiry, or project feedback, I&apos;d love to hear from you.
              </p>
            </div>

            {submitted ? (
              <div className="bg-blue-950/40 border border-blue-500/40 rounded-lg p-6 text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-blue-400 mx-auto" />
                <h4 className="text-base font-bold text-white">Message Prepared!</h4>
                <p className="text-xs text-slate-300">
                  Your email draft is ready. If your email client did not open automatically,{" "}
                  <a href={buildMailtoUrl()} className="text-blue-400 underline font-mono">
                    click here to open it
                  </a>{" "}
                  or email{" "}
                  <a href={`mailto:${CANDIDATE_PROFILE.email}`} className="text-blue-400 underline font-mono">
                    {CANDIDATE_PROFILE.email}
                  </a>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: "", email: "", message: "" });
                  }}
                  className="px-4 py-1.5 text-xs font-mono text-blue-400 hover:text-white border border-blue-500/30 rounded"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Recruiter Name / Hiring Manager"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded bg-[#10131a] border border-[#334155] text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="recruiter@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded bg-[#10131a] border border-[#334155] text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-slate-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Hi Alok, we reviewed your portfolio and would like to discuss an opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded bg-[#10131a] border border-[#334155] text-white text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-mono font-medium text-white bg-blue-600 hover:bg-blue-500 rounded border border-blue-500 transition-all shadow-md shadow-blue-600/20 active:scale-[0.98] cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message via Email</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
