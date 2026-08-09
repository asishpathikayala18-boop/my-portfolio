# AI Prompts — Asish Pathikayala Portfolio

A collection of the key prompts used to design, build, and refine this portfolio using **Google Antigravity (AGY)** — an agentic AI coding assistant.

---

## Phase 1 — Initial Design & Architecture

### Portfolio Concept
```
Create a premium personal portfolio for Asish Pathikayala, a CSE graduate.
The portfolio should feel like a premium printed autobiography — not a 
conventional website. Use a book metaphor as the entry point, then transition 
into a structured chapter-based storytelling experience.
```

### Opening Animation
```
Redesign the opening screen of my personal portfolio based on the visual 
direction of the provided reference image. The reference image represents 
the first layer / opening cover of the experience. Preserve the overall 
feeling of a premium physical book cover, but make the identity completely 
personal to Asish Pathikayala.

Core Title: ASISH PATHIKAYALA
Directly underneath: The Story of a CSE Graduate

Do NOT use any AI-related or futuristic terminology.
```

---

## Phase 2 — Navigation System

### Chapter Navigation Architecture
```
PORTFOLIO NAVIGATION SYSTEM — IMPLEMENT EXACTLY

Implement the portfolio as a structured storytelling experience with TWO modes:

MODE 1 — OPENING EXPERIENCE
The initial cover is a physical-book-inspired opening.
This physical book effect should happen only once.

MODE 2 — MAIN PORTFOLIO
After the opening, the website becomes a premium editorial portfolio.
Use hybrid navigation:
- Mouse wheel / trackpad snap between chapters
- Contents overlay panel
- Previous / Next controls
- Keyboard: Arrow keys, PgUp, PgDn, Home, End, Escape
- Chapter indicator: 01 / 07
```

### Layout Fix
```
CRITICAL HERO SECTION REWORK — DO NOT PRESERVE THE CURRENT LAYOUT

The entire primary hero composition must be visible within the first viewport.
Do not use overflow: hidden in a way that clips important hero content.
Do not solve the issue by shrinking everything excessively.
Instead, create a proper responsive layout using clamp() for typography.
```

---

## Phase 3 — Content & Personalization

### Personal Details Integration
```
gmail: asishpathikayala18@gmail.com
github: https://github.com/asishpathikayala18-boop
linkedin: www.linkedin.com/in/asishpathikayala
mobile: 8367666773

Use the uploaded screenshots for projects.
Use the certificate files in the certification section.
Use the resume file for the download button.
```

### Project Gallery
```
For Financial Intelligence System:
- Use user dashboard as main image
- Separate user and admin screenshots in the gallery
- Add screenshot gallery button and case study button
- Add live deployment link: https://financial-intelligence-system-with.onrender.com
```

---

## Phase 4 — Polish & Refinements

### Color Correction
```
Change the colour — the yellow background doesn't look right.
Replace with a warm ivory/antique beige that matches a premium editorial feel.
```

### Cover Fix
```
PATHIKAYALA is out of the book — fix only the text sizing.
Don't change anything else.
```

### Content Corrections
```
- B.Tech started in 2022 not 2021
- Remove Java, C++, TypeScript from Programming skills
- Remove Tailwind CSS, Framer Motion from Frontend
- Remove Django, Flask from Backend
- Remove Firebase, PostgreSQL from Database
- Remove Pandas from AI & Analytics
- Replace "Builder" with "Creator" on hero section
- First lines of code: replace C++ with C
```

---

## Prompt Engineering Notes

- **Be specific about what NOT to do** — "Do not use dark theme", "Do not use neon", "Do not use Glassmorphism" helped avoid unwanted design directions.
- **Reference images work well** — Uploading a reference image alongside a prompt produced far more accurate results than text descriptions alone.
- **Structural problems need structural fixes** — Prompts like "just reduce the margin" failed; the root fix required rewriting the layout architecture.
- **Incremental refinement** — Each session built on the previous, with small targeted corrections rather than full rebuilds wherever possible.
