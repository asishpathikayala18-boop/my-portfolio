# Future of India — Resume & CV Builder

> **Milestone:** My very first frontend website, built when I began learning HTML, CSS, and JavaScript.

**Live Demo:** [https://resume-and-cv-builder.onrender.com](https://resume-and-cv-builder.onrender.com)

---

## Simple Overview

**Future of India – Resume & CV Builder** is a clean, beginner-friendly web application that runs completely in the browser and helps students and professionals create ATS-friendly resumes and detailed CVs in minutes — without needing accounts or design software.

You save your profile once on the homepage, pick either the **Resume Builder** or **CV Builder**, choose your career domain, type in your details, watch the live formatted preview update in real time, and export your document directly.

---

## Key Features

- **One-Time Profile Setup:** Save your full name and email in `localStorage` on the landing page so both builders auto-fill your details.
- **Dual Builders:**
  - **Resume Builder (`resume.html`)** — Compact, ATS-friendly single/two-page resume layout.
  - **Curriculum Vitae (`cv.html`)** — Extended academic and technical CV format with publications, major system projects, and draft save/load controls.
- **6 Industry Domains:** Tailored section headings and formatting tips for Software Engineering / IT, Medical & Healthcare, Teaching & Academia, Civil / Mechanical Engineering, Filmmaking / Creative Arts, and Business & Marketing.
- **Live Split-Screen Preview:** Updates instantly as you type, with optional profile photo upload.
- **Export Ready:** Download as **PDF**, **DOCX** (CV Builder), or print cleanly directly from the browser.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Storage:** Browser `localStorage` for saved profiles & CV drafts
- **Local Server / Hosting:** Lightweight Python static server (`server.py`) & Render Static Site deployment

---

## Screenshots Included

1. `screenshots/home.png` — Landing page with profile setup and builder launcher
2. `screenshots/resume-builder.png` — ATS-friendly Resume Builder with domain selector & live preview
3. `screenshots/cv-builder.png` — Curriculum Vitae (CV) Builder with draft management & export tools
