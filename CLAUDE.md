# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # start dev server with Turbopack
npm run build    # production build
npm start        # start production server
npm run lint     # ESLint (next lint)
```

No test suite exists in this project.

## Project Structure

```
nabil-ahmed/
├── app/
│   ├── layout.tsx                        # Root layout: Header, Footer, CustomCursor
│   ├── page.tsx                          # Homepage (all sections + VerticalButton ×3)
│   ├── globals.css
│   ├── components/
│   │   ├── HeroSection/                  # Name, profile image, intro, social links
│   │   ├── AboutSection/                 # Bio text + profile picture
│   │   ├── EducationSection/             # Reads education[] from data.json
│   │   ├── ExperienceSection/            # Reads experience[] from data.json
│   │   ├── SkillSection/                 # Reads skills[] from data.json
│   │   ├── Timeline/                     # Shared timeline UI for education/experience
│   │   ├── ContactForm/                  # Form → Firestore contacts collection
│   │   ├── Header/                       # Nav bar
│   │   ├── HeaderMenu/                   # Mobile/overlay menu
│   │   ├── CustomCursor/                 # Cursor follower (pure React state + CSS)
│   │   ├── CustomAlert/                  # Alert/toast UI
│   │   ├── VerticalButton/               # Fixed-position side buttons on homepage
│   │   └── Video/                        # Video embed component
│   ├── contact/
│   │   └── page.tsx
│   ├── projects/
│   │   ├── page.tsx                      # Projects grid listing
│   │   └── [slug]/
│   │       ├── page.tsx                  # Dynamic project detail
│   │       └── page.module.css
│   ├── hooks/
│   ├── data/
│   │   ├── data.json                     # name, title, about, education, experience, skills
│   │   └── project.json                  # projects array (drives routes + listing)
│   └── utils/
│       └── firebase.ts                   # Firestore db export
├── public/                               # Static images and SVGs
├── next.config.ts
├── tsconfig.json                         # Path alias: @/* → ./*
└── eslint.config.mjs
```

## Architecture

**Framework:** Next.js 15 App Router. Routes: homepage (`app/page.tsx`), projects listing (`app/projects/page.tsx`), project detail (`app/projects/[slug]/page.tsx`), contact (`app/contact/page.tsx`). Root layout (`app/layout.tsx`) wraps all pages with `Header`, `Footer`, and `CustomCursor`.

**Styling:** CSS Modules throughout. Every component directory contains a `.module.css` file alongside the component file. Files use camelCase naming (e.g., `contactForm.module.css`). Global styles are in `app/globals.css`.

**Animations:** Two libraries used together — do not consolidate them:
- **GSAP** (`@gsap/react`) via `useGSAP` hook for continuous/looping animations (e.g., profile image rotation, fade-in on mount). Scoped to element refs.
- **Motion** (`motion/react`) for entry transitions. Standard pattern: `initial={{ y: 40, opacity: 0 }}`, `animate={{ y: 0, opacity: 1 }}`, `transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}`.

Nearly all components are `'use client'`. Do not convert to async Server Components without verifying GSAP/Motion compatibility.

**Content:** Portfolio data is driven entirely by JSON — edit these files to update site content:
- `app/data/data.json` — top-level fields: `name`, `title`, `aboutMeDescription1`, `aboutMeDescription2`, plus arrays `education`, `experience`, `skills`
- `app/data/project.json` — `projects` array; each entry has `id`, `title`, `description`, `image`, `link`, `technologies[]`

The `slug` for dynamic project routes is derived from the project `title` (lowercased, hyphenated) — adding a project to `project.json` automatically creates a route.

**Firebase:** Contact form submissions write to a `contacts` Firestore collection via `addDoc`. Firebase is initialized in `app/utils/firebase.ts` from these `.env` variables:

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_DATABASE_URL
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
```

**Dynamic route params:** Next.js 15 requires `params` to be awaited. Follow the existing pattern in `app/projects/[slug]/page.tsx`:

```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
}
```
