# Financial Intelligence System

## Problem
People often manage their finances across separate, disconnected tools — one for loan/EMI calculations, another for expense tracking, another for financial analysis. This makes it hard to get a complete picture of financial health in one place.

## Role
Team Lead (team of 4) — B.Tech final-year project, built for a hypothetical financial services scenario.

## My Contributions
- Planned the overall system architecture and coordinated the team's work across modules
- Designed and built the React frontend, including dashboard layouts and UI
- Integrated the frontend with the Node.js/Express backend APIs
- Contributed to the database design
- Implemented role-based authentication (separate User and Admin dashboards/permissions)
- Integrated core financial features: EMI calculation, expense tracking, and dashboard visualizations
- Reviewed teammates' modules and resolved integration issues to ensure the full application worked as one system

## Tech Stack
React · Node.js · Express.js · SQL (relational database) · Role-based Authentication

## Key Challenge
The frontend and backend didn't communicate correctly at first — some API calls hit incorrect endpoints, and in places the data shape returned by the backend didn't match what the React components expected. This caused pages to show no data or throw rendering errors.

**Fix:** Debugged systematically — checked the Network tab to confirm requests were reaching the backend, compared Express route definitions against the URLs called from React, corrected the endpoint paths, and updated the frontend to handle the actual response structure. Tested each API individually before re-integrating.

## Outcome
- Presented and demonstrated the complete application to the faculty evaluation panel; evaluated on functionality, technical implementation, and understanding of the technologies used
- Source code available on GitHub (README currently being expanded with architecture, setup instructions, and screenshots)
- Not yet deployed to a live environment — deployment is a planned next step for the portfolio version

## What This Demonstrates
Full-stack integration (React ↔ Express ↔ SQL), role-based access design, systematic debugging, team leadership and coordination, and frontend design focused on clarity and usability rather than just appearance.

---

## The Full Story

### Why I Built It

Many people rely on separate tools to manage different parts of their financial life — one app for calculating loan EMIs, another for tracking expenses, and no single place to see the full picture. I built the Financial Intelligence System as my B.Tech final-year project to bring these related financial functions into one integrated application. The project was set in a hypothetical financial services context, where users could manage their financial information — EMI calculations, expenses, and financial insights — through a single system, while administrators had a separate dashboard to monitor and manage the system.

I led a team of four for this project. As team lead, I was responsible for planning the overall architecture, coordinating the team's work, and making sure the different modules integrated correctly into one working application. Beyond leading, I was also hands-on: I designed and built the React frontend, connected it to the Node.js/Express backend, contributed to the database design, implemented role-based authentication, and integrated the core financial features so they worked together rather than as isolated pieces.

### Technical Decisions: Database Design

The database was structured around the core financial activities of the app: Users, Expenses, Loans, and EMI Calculations. The Users table was the foundation — it held login credentials, profile information, and a role attribute (User or Admin), which the authentication system used to control access to different dashboards and features. Expense records, loan information, and EMI calculations were all linked back to a user through their user ID, rather than duplicating data across tables. This kept the data model consistent and made it straightforward to generate personalized dashboards and summaries for each user.

Since this was an academic project, I deliberately kept the database structure simple and relational rather than building out a highly complex enterprise-style schema. The goal was a clear, maintainable structure that supported role-based access and efficient data retrieval — not unnecessary complexity for its own sake.

### The Challenge: Frontend-Backend Integration

The most difficult technical problem I ran into personally was getting the React frontend and Express backend to communicate reliably. Early on, some features failed or displayed incorrect data. Using the browser's Network tab and backend logs, I traced the issue to two things: some frontend calls were hitting incorrect API endpoints, and in a few places the data structure the backend returned didn't match what the React components expected to render.

I fixed this by working through it systematically rather than guessing which side was at fault. I verified each request and response in the Network tab, cross-checked the Express route definitions against the URLs the frontend was calling, corrected the mismatched endpoints, and updated the frontend code to handle the actual shape of the data being returned. After that, I tested each API individually before re-integrating it into the full application, rather than testing everything at once and trying to isolate failures after the fact.

That experience taught me to debug by checking the request, the response, and the data flow in sequence — instead of assuming the bug lives only in the frontend or only in the backend.

### Frontend Design

Alongside the backend integration work, I also focused on improving the frontend itself. The initial interface was functional but not intuitive, so I went through several iterations of the dashboard layout — reorganizing financial information so it was easier to scan, and improving navigation between sections. I made these changes based on usability, not just visual appearance. My view is that a good frontend isn't just visually appealing — it should help users understand information quickly and complete their tasks with less effort.

### Trade-offs and What I'd Do Differently

If I rebuilt this project today, I'd change two things. First, the frontend architecture — during development I focused on getting features working, and as the app grew, some components became larger and harder to maintain than they should have been. I'd now organize the project with reusable components, a cleaner folder structure, a shared service layer for API calls, and more deliberate state management.

Second, I'd take deployment and testing more seriously from the start. Since this was an academic project, the priority was delivering a working application, not a production-ready one. Today, I'd deploy both the frontend and backend to a cloud platform, add automated tests for the key features, and follow a more consistent workflow using Git branches and code reviews.

This project taught me that writing working code is only the first step — building software that's maintainable, testable, and easy to extend matters just as much, especially as part of a team.

### Outcome

The project was completed and presented to our faculty evaluation panel as our final-year assessment, which focused on functionality, technical implementation, and our understanding of the technologies used. It isn't deployed to a live environment yet — that's a planned next step so it can be demonstrated online as part of my portfolio. The code is on GitHub, and I'm currently expanding the README with a project overview, architecture notes, setup instructions, and screenshots.

### What This Project Proves About Me

This project shows that I can build and integrate a complete web application, not just isolated features — designing a React frontend, connecting it to a Node/Express backend, working with a relational database, and implementing role-based authentication. It also shows that I can debug methodically when parts of a system don't work together as expected, and that I think about frontend design in terms of usability, not just appearance.

As team lead, I learned how to coordinate a team, divide responsibilities, and make sure separate modules came together as one working system. More broadly, this project taught me that software engineering isn't only about writing code — it's about understanding a problem, collaborating with others, making deliberate technical trade-offs, debugging systematically, and delivering something people can actually use.

I'm early in my career, but this project reflects a solid foundation in full-stack development, team leadership, and practical problem-solving.
