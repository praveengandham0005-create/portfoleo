# Praveen Gandham — Developer & Data Analyst Portfolio

A modern, responsive dark-themed personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Dark Navy & Neon Accent Theme**: `#080B14` canvas with electric purple and cyan highlights, glassmorphic cards, and subtle gradient borders.
- **Sticky Navigation**: Active section highlighting, smooth scrolling, resume download CTA, and an accessible mobile drawer.
- **Interactive Hero**: Animated role switcher (`Aspiring Data Analyst`, `Python Developer`, `SQL Developer`, `Data Enthusiast`) paired with a live Python/Snowflake SQL workspace preview.
- **Configurable Content Architecture**: All personal details, skills, projects, education, and certifications live in `src/data/portfolio.ts`.
- **Validated Contact Form**: Client-side validation with transparent backend configuration detection via `NEXT_PUBLIC_CONTACT_ENDPOINT`.
- **SEO & Accessibility Ready**: Open Graph metadata, semantic HTML landmarks, skip-to-content link, `robots.ts`, and `sitemap.ts`.

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Tailwind CSS v4 & dark theme base styles
│   ├── layout.tsx           # Fonts, SEO & Open Graph metadata
│   ├── page.tsx             # Main single-page portfolio assembly
│   ├── robots.ts            # Robots metadata route
│   └── sitemap.ts           # Sitemap metadata route
├── components/              # Reusable UI primitives (Navbar, Footer, Cards, Buttons)
├── data/
│   └── portfolio.ts         # Central editable portfolio content & links
├── hooks/                   # Custom React hooks (useActiveSection, useTypewriter, useScrolled)
├── sections/                # Page sections (Hero, About, Skills, Projects, Education, Certifications, Contact)
└── utils/                   # Classname helper & contact form validation
public/
├── images/projects/         # Project dashboard visuals
└── Praveen_Gandham_Resume.pdf
```

## Getting Started Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Optional Environment Variables**:
   Copy `.env.example` to `.env.local` if you want to configure a contact form endpoint (e.g., Formspree) or a production `NEXT_PUBLIC_SITE_URL`:
   ```bash
   cp .env.example .env.local
   ```

## Production Build Verification

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deploying to Vercel

This project uses Vercel's default Next.js configuration with zero custom server requirements:

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Framework Preset (**Next.js**) and build command (`npm run build`).
4. (Optional) Add `NEXT_PUBLIC_CONTACT_ENDPOINT` and `NEXT_PUBLIC_SITE_URL` in Vercel **Project Settings → Environment Variables**.
5. Click **Deploy**.
