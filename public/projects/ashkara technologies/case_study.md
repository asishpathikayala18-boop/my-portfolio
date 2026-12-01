# Case Study: AshKara Technologies - Full-Stack Enterprise Platform

## Overview
**Project Name:** AshKara Technologies  
**Role:** Founder & Full-Stack Developer  
**Live Platform:** [https://ashkara-technologies.vercel.app](https://ashkara-technologies.vercel.app)  
**Objective:** Architected and launched a full-stack engineering project & solutions platform featuring a searchable 150+ project catalog across 12 domains, interactive project blueprints, client consultation workflows, and an authenticated admin control center.

## Tech Stack
- **Frontend:** React 19, Vite, TypeScript, Tailwind CSS, React Router, React Query, Framer Motion, Chart.js/Recharts.
- **Backend:** Node.js, Express, TypeScript, MongoDB (Mongoose).
- **Security & Infrastructure:** JWT Authentication, Bcrypt, Helmet, Express Rate Limit, Multer (File Uploads), CORS.

## Key Features & Implementations

### 1. Dynamic Public-Facing Portal
- Developed a high-performance, SEO-optimized public website utilizing React and Tailwind CSS.
- Built reusable UI components with dynamic animations (Framer Motion) for an engaging user experience across Home, About, Services, Projects, and Contact pages.
- Implemented responsive design principles, ensuring a flawless mobile-first experience.

### 2. Comprehensive Admin Dashboard
- Architected a secure, authenticated admin area with role-based access control (RBAC).
- **Inquiry Management:** Created a centralized system to capture, track, and manage client leads from the public contact forms.
- **Portfolio & Project Management:** Developed an interface to dynamically create, edit, and organize project blueprints, categories, and case studies showcased on the public site.
- **Media Library:** Integrated a full media management system with file uploads handled seamlessly via Multer.
- **Analytics:** Integrated visual data representations using Chart.js to monitor platform engagement and business metrics.

### 3. Backend Architecture & Security
- Designed a scalable RESTful API with Express and TypeScript, focusing on clean separation of concerns (Controllers, Services, Routes, Models).
- Secured the application using industry best practices: JWT-based stateless authentication, password hashing with Bcrypt, rate limiting to prevent brute-force attacks, and Helmet for HTTP header security.
- Designed an optimized MongoDB schema to handle complex relationships between clients, projects, categories, and inquiries.

## Challenges & Solutions
- **State Management & Data Fetching:** Managing complex asynchronous state in the admin panel was streamlined by implementing **React Query**, which reduced boilerplate, handled caching, and improved perceived performance with optimistic UI updates.
- **File Upload Persistence:** Handled multipart form data seamlessly using Multer, designing a scalable file structure that supports future migration to cloud buckets (e.g., AWS S3).
- **Type Safety Across the Stack:** Maintained a strict TypeScript environment across both the frontend and backend, which eliminated a whole class of runtime errors and improved development velocity.

## Impact & Results
- Delivered a fully functional, production-ready enterprise platform that significantly reduces the time required to update portfolio content and manage client leads.
- Achieved exceptional performance metrics (Lighthouse scores) through Vite's optimized build process and efficient React rendering.
- Created a highly maintainable and extensible codebase that allows for rapid iteration and feature additions.
