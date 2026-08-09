# Asish Pathikayala — Personal Portfolio

> *"Some things are built. Some things are discovered. This is where mine began."*

A premium editorial portfolio built as an interactive storytelling experience — designed to feel like turning the pages of a personal book, not scrolling through a conventional webpage.

---

## Live Demo

🔗 **[Coming Soon — Deploy via Vercel/Render]**

---

## Preview

The portfolio opens with a physical hardcover book animation, then guides the visitor through a structured chapter-by-chapter journey:

| Chapter | Title | Content |
|---|---|---|
| — | Introduction | Photo, identity, resume download |
| — | Chapters | Interactive chapter index |
| 01 | My Beginning | Education & journey timeline |
| 02 | What I Learned | Skills & certifications |
| 03 | What I Built | Projects with galleries & live links |
| 04 | Behind the Work | Case studies & architecture |
| 05 | AshKara | Venture — ideas & vision |
| 06 | What's Next | Future goals |
| 07 | Let's Connect | Contact |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Playfair Display, Inter (Google Fonts) |
| Deployment | Vercel / Render |

---

## Features

- 📖 **Book Opening Animation** — Realistic hardcover open on first visit
- 📑 **Chapter Navigation** — Wheel scroll, keyboard arrows, dot tracker, and Contents overlay all navigate between chapters
- ⌨️ **Full Keyboard Support** — `↑` `↓` `PgUp` `PgDn` `Home` `End` `Esc`
- 🖼️ **Project Gallery** — User & Admin screenshot galleries for Financial Intelligence System
- 📄 **Case Studies** — Linked markdown case study documents for each project
- 🔗 **Live Project Links** — Direct links to deployed projects
- 📱 **Responsive** — Works on desktop, tablet, and mobile
- 🏠 **Home Button** — Click the wordmark at any point to return to Introduction

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/asishpathikayala18-boop/my-portfolio.git

# Navigate into the project
cd my-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder.

---

## Project Structure

```
src/
├── components/
│   ├── MainLayout.tsx          # Core layout — navigation, chapters, transitions
│   ├── OpeningAnimation.tsx    # Book cover opening animation
│   └── pages/
│       ├── HeroPage.tsx        # Introduction — photo, name, identity
│       ├── ChapterIndexPage.tsx# Chapter selection index
│       ├── BeginningPage.tsx   # 01 — My Beginning
│       ├── WhatILearnedPage.tsx# 02 — Skills & Certifications
│       ├── WhatIBuiltPage.tsx  # 03 — Projects & Galleries
│       ├── BehindTheWorkPage.tsx# 04 — Case Studies
│       ├── AshKaraPage.tsx     # 05 — AshKara Technologies
│       ├── WhatsNextPage.tsx   # 06 — Future Goals
│       └── ContactPage.tsx     # 07 — Let's Connect
public/
├── Professional.jpeg           # Profile photo
├── Asish resume.pdf            # Downloadable resume
├── certifications/             # Certificate PDFs
└── projects/                   # Project screenshots & case studies
```

---

## Projects Featured

### Financial Intelligence System
An AI-powered personal finance platform with real-time analytics, a financial chatbot, loan & EMI calculators, and a full admin management panel.

- 🔗 **Live:** [financial-intelligence-system-with.onrender.com](https://financial-intelligence-system-with.onrender.com)
- Stack: React · Python · MongoDB · OpenAI API · Render

### AI Resume Analyzer
An NLP-powered tool that scores resumes against job descriptions, delivers ATS compatibility analysis, and provides actionable improvement suggestions.

- Stack: React · Node.js · OpenAI · NLP

### AshKara Technologies
A software venture focused on delivering AI-driven tools and web applications that bridge complex technology with everyday human needs.

---

## Contact

| | |
|---|---|
| 📧 Email | [asishpathikayala18@gmail.com](mailto:asishpathikayala18@gmail.com) |
| 💼 LinkedIn | [linkedin.com/in/asishpathikayala](https://www.linkedin.com/in/asishpathikayala) |
| 🐙 GitHub | [github.com/asishpathikayala18-boop](https://github.com/asishpathikayala18-boop) |
| 📱 Phone | +91 8367666773 |

---

## License

This project is personal and not open for reuse or redistribution. All content, design, and code belongs to **Asish Pathikayala**.
