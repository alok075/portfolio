# Alok Kumar — Developer Portfolio

Personal portfolio website built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React & custom SVG social icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

- **Content & Links:** Edit `src/data/portfolioData.ts` to update your profile, skills, projects, experience, education, certifications, and social URLs.
- **Resume PDF:** Place your PDF at `public/resume.pdf` and set `resumeUrl: "/resume.pdf"` in `src/data/portfolioData.ts` to switch the hero CTA from **Request Resume** to **Download Resume**.

## Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```
