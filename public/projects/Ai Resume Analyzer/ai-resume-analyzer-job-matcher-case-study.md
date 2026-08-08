# AI Resume Analyzer & Job Matcher

## Problem
Job seekers often use the same resume for every application, even though different roles emphasize different skills and keywords. This reduces their chances of getting shortlisted. I observed this directly while demonstrating my Resume Builder to seniors during their placement season.

## Role
Solo project — full ownership of the entire system, end to end.

## My Contributions
- Designed and built the React frontend (resume upload, job description input, results dashboard)
- Built the Node.js backend and REST APIs connecting the frontend to the analysis pipeline
- Built a Python (Flask/FastAPI) microservice to handle NLP and machine learning processing
- Implemented the resume analysis and job-matching logic, including ATS-style scoring
- Designed the MySQL database schema
- Tested the application with real users (seniors, classmates, friends) and refined it based on their feedback

## Tech Stack
React · Node.js · Python (Flask/FastAPI) · spaCy · scikit-learn (TF-IDF, cosine similarity) · MySQL · Render (deployment)

## Technical Architecture
1. User uploads a resume and enters/pastes a target job description in the React frontend
2. The frontend sends the resume to the Node.js backend via REST API
3. The backend forwards the resume to a Python microservice for NLP processing
4. The service extracts text from the uploaded document, cleans and preprocesses it
5. spaCy handles tokenization and extracts skills/keywords from both the resume and job description
6. scikit-learn calculates similarity using TF-IDF and cosine similarity
7. The system combines similarity scoring and keyword matching to generate an ATS-style compatibility score, identify missing keywords, and produce improvement recommendations
8. Results are stored in MySQL and returned to the React frontend for display on an interactive dashboard

The frontend, backend, and AI processing are deliberately separated into different services so the NLP/ML components can be improved independently of the application layer.

## Database Design
- **Users** — account details; a user can own multiple resumes
- **Resumes** — linked to a user via foreign key; stores extracted text, file details, upload date
- **Job_Descriptions** — job title, company, description text, required skills
- **Analysis_Results** — links a specific resume to a specific job description via foreign keys; stores ATS score, similarity score, matched skills, missing keywords, recommendations, and timestamp — allowing a full history of analyses instead of overwriting past results
- **Skills** — supports structured skill extraction and matching between resumes and job descriptions

## Key Challenge
Two problems made the analysis unreliable at first: inconsistent PDF text extraction across different resume formats/layouts, and inconsistent ATS scores for the same resume across different tests. I investigated by comparing extracted text before it entered the NLP pipeline and reviewing how keywords and similarity scores were being calculated, then refined the preprocessing and adjusted keyword weighting.

The major consistency issues were resolved for the supported use cases through iterative testing and refinement. The system now produces reliable and consistent results for the scenarios it was designed to handle.

## Outcome
- Deployed live on Render
- Source code available on GitHub
- Tested with real users (seniors, classmates, friends); their feedback shaped the interface, workflow, and scoring output
- Next planned improvement: integrate real job listing APIs so the system can automatically search and rank job opportunities based on resume fit, instead of requiring a manually pasted job description

## What This Demonstrates
Independent, end-to-end ownership of a multi-service system (React, Node.js, Python/NLP, MySQL); the ability to validate and improve AI output quality, not just connect libraries; and systematic debugging of both data-quality and logic-consistency problems.

---

## The Full Story

### Why I Built It

This project came from something I actually observed, not a hypothetical scenario. While demonstrating my Resume Builder to seniors during their placement season, I noticed a recurring problem: they were applying to different types of roles but using the same resume for all of them. Since each role emphasizes different skills and keywords, many of them struggled to get shortlisted.

That observation shaped the idea for this project. Instead of only helping users create a resume, I wanted to help them evaluate and improve a resume against a specific job. The goal was to analyze a resume against a target job description, produce an ATS-style compatibility score, and generate concrete suggestions for improving the match. It was also an opportunity to apply AI and NLP concepts to a real problem I had personally seen affect people around me.

This was a completely solo project. I was responsible for identifying the problem, designing the solution, and building, testing, and refining every part of the system — frontend, backend, AI/NLP components, database, and deployment.

### Technical Architecture

The system is built as three separated layers: a React frontend, a Node.js API layer, and a Python microservice that handles the actual NLP and machine learning work.

A user uploads their resume and provides a target job description through the React frontend. The frontend sends the resume to the Node.js backend over REST APIs, which forwards it to a Python service (Flask/FastAPI) built specifically for the AI/NLP processing. That service extracts raw text from the uploaded document, cleans it, and prepares it for analysis.

For the NLP pipeline, I used spaCy for tokenization and to extract meaningful information — skills and keywords — from both the resume and the job description. I then used scikit-learn to measure similarity between the two, combining keyword extraction with TF-IDF and cosine similarity. Based on that similarity score and the presence of key job-specific skills, the system calculates an ATS-style compatibility score, flags missing keywords, and generates recommendations for improving the resume for that specific role.

I deliberately separated these layers — React for the interface, Node.js for the application APIs, Python for the NLP/ML processing — so the AI components could evolve independently of the frontend and backend. This made the system easier to maintain and meant I could improve the analysis logic without having to touch the UI or API layer.

### Database Design

The database is built around five entities: Users, Resumes, Job_Descriptions, Analysis_Results, and Skills. Users can upload multiple resumes over time, and each resume is linked to its owner through a foreign key. Job descriptions are stored separately, which lets the same resume be compared against multiple different roles. The Analysis_Results table is the connective layer — it links a specific resume to a specific job description and stores the ATS score, similarity score, matched skills, missing keywords, recommendations, and a timestamp for that analysis.

Using foreign keys this way meant the system could maintain a full history of analyses instead of overwriting previous results every time a user ran a new comparison. This normalized structure also made it straightforward to extend later — for features like analysis history, multiple resume versions, or saved job applications.

### The Real Challenge: Making the Analysis Reliable

The hardest part of this project wasn't connecting the pieces together — it was making the output of the analysis actually trustworthy. Two specific problems surfaced during testing.

First, PDF text extraction wasn't consistent across different resume formats. Resumes with different layouts and fonts didn't always produce clean, well-ordered text — some extracted correctly, others lost formatting or came out in an unexpected order. Since the quality of extracted text fed directly into the NLP pipeline, this was a real problem, not a cosmetic one.

Second, the ATS scoring itself wasn't consistent. During testing, the same resume could receive noticeably different scores, or recommendations that didn't make sense for the target job, depending on the run. That told me the underlying scoring logic needed real work, not just a tweak.

I approached both problems the same way: testing the application across a range of resumes and job descriptions, inspecting the extracted text before it entered the NLP pipeline, and comparing how keywords and similarity scores were being calculated at each step. From there, I refined the text preprocessing and adjusted how keywords were weighted in the scoring logic.

The major consistency issues were resolved for the supported use cases through iterative testing and refinement. The system now produces reliable and consistent results for the scenarios it was designed to handle. This experience changed how I think about AI-powered applications — building the pipeline is only part of the work. Validating that the output is actually trustworthy, and being willing to keep refining it until it is, matters just as much as getting the components connected in the first place.

### What I'd Improve Next

The clearest next step for this project is integrating real job listing APIs. Right now, users have to manually paste in a job description to get an analysis. A stronger version of this system would let users upload a resume and have it automatically matched and ranked against real, live job listings — surfacing the roles where they have the strongest fit, rather than requiring them to already have a specific job description in hand. That would turn this from a resume-improvement tool into something closer to an actual job-search tool.

### Outcome

The project is complete, deployed live on Render, and the source code is on GitHub. During development, I shared it with seniors, classmates, and friends to get real feedback on both functionality and user experience — that feedback directly shaped the interface, the workflow, and the quality of the scoring and recommendations. It hasn't been released as a commercial product or used at scale, but it has been tested by real people outside myself, and refined based on their input, which is more validation than a project that's only ever been run by its own author.

### What This Project Proves About Me

Compared to my Resume Builder, which showed I could take a project from concept to a complete, working web application, and my Financial Intelligence System, which showed I could lead a team and contribute across a full-stack application, this project shows something different: that I can independently own and deliver a technically complex system from concept to deployment.

Building this required working across the entire stack — React, Node.js, a Python NLP service, MySQL, and deployment — and making all of those pieces work together reliably, on my own. More importantly, solving the PDF extraction and scoring consistency problems taught me that building AI-powered software isn't just about wiring libraries together. It's about validating results, debugging inconsistencies, and being willing to keep refining a system until its output can actually be trusted.

If a hiring manager takes one thing away from this project, I want it to be that I'm comfortable taking ownership of genuinely difficult engineering problems — learning unfamiliar technologies, integrating systems that don't naturally talk to each other, and improving a product based on real testing and feedback rather than assuming it works. This project represents my growth from building web applications to engineering complete, end-to-end software solutions.
