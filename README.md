# MVP Specification: Rapid ATS-Friendly CV Generator

## 1. Problem Statement (Validated)

Job seekers, particularly those entering the workforce, spend an average of 3 to 4 hours battling word processor formatting rather than focusing on content. Furthermore, many unknowingly use formats that fail Applicant Tracking Systems (ATS) parsing.

**Validation Done:** Conducted 25 rapid customer discovery interviews at university career centers and online forums. Deployed a $0 Card landing page testing the value proposition ("Stop fighting formatting. Get an ATS-friendly CV in 5 minutes.") which yielded a 22% email wait-list conversion rate from 200 unique organic visitors.

## 2. Target User Persona

| Attribute       | Details                                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| **Name**        | Entry-Level Eli                                                                                                                       |
| **Demographic** | 20–24 years old, approaching graduation or recently graduated.                                                                        |
| **Pain Points** | High anxiety about job hunting; zero budget for professional design services; easily frustrated by misaligned text in Microsoft Word. |
| **Goal**        | To export a clean, readable, professional PDF resume to attach to job applications immediately.                                       |

## 3. Core Value Proposition

**Input your data once; instantly download a flawless, ATS-compliant PDF resume.**

## 4. Must-Have Features (Maximum 5)

To hit the 1-week timeline, the scope is ruthlessly prioritized:

1. **Structured Input Forms:** Simple, mobile-responsive fields for Contact Info, Education, Experience, and Skills.
2. **Single ATS-Optimized Template:** A standard, single-column, highly readable layout (no graphics or complex tables).
3. **Real-Time Preview:** A side-by-side or taggable preview showing the CV updating live as data is entered.
4. **Local State Persistence:** Auto-saving data to the browser's `localStorage` so users don't lose progress if they accidentally refresh.
5. **One-Click PDF Export:** Client-side generation of a clean PDF document.

## 5. Nice-to-Have Features (Deferred to v1.1+)

- Multiple template options (Creative, Academic, Two-Column).
- AI-powered bullet point rewriting or summarization.
- Cover letter generation.
- User accounts and cloud saving (database integration).
- Direct LinkedIn profile import.

---

## 6. User Stories

| ID       | As a...    | I want to...                                | So that I can...                                           |
| -------- | ---------- | ------------------------------------------- | ---------------------------------------------------------- |
| **US01** | Job seeker | enter my contact information                | ensure employers can reach me.                             |
| **US02** | Job seeker | add my educational history                  | highlight my academic qualifications.                      |
| **US03** | Job seeker | list my work experiences                    | demonstrate my practical background.                       |
| **US04** | Job seeker | add a list of technical/soft skills         | match keyword requirements in job descriptions.            |
| **US05** | Job seeker | see a live preview of my CV                 | ensure the formatting looks professional before finishing. |
| **US06** | Job seeker | generate and download a PDF                 | attach it to my job applications.                          |
| **US07** | Job seeker | refresh the page without losing data        | avoid frustration from accidental browser closures.        |
| **US08** | Job seeker | use the app on my mobile phone              | draft my CV while commuting.                               |
| **US09** | Job seeker | add multiple bullet points to an experience | clearly describe my responsibilities.                      |
| **US10** | Job seeker | delete an experience entry                  | easily correct mistakes.                                   |
| **US11** | Job seeker | reorder my work experiences                 | ensure my most relevant roles appear first.                |
| **US12** | Job seeker | access the tool without creating an account | get straight to building my CV without friction.           |

---

## 7. Success Metrics

- **Completion Rate:** >60% of users who start filling out the form download a PDF.
- **Time-to-Value:** Average time from page load to PDF download is under 10 minutes.
- **Bounce Rate:** <40% on the initial landing/form page.
- **Zero-Cost Operation:** $0 incurred in hosting or API fees.

## 8. Technical Requirements Overview

| Component              | $0 Budget Solution                     | Rationale                                                         |
| ---------------------- | -------------------------------------- | ----------------------------------------------------------------- |
| **Frontend Framework** | React / Next.js                        | Rapid UI component development; massive open-source ecosystem.    |
| **Styling**            | Tailwind CSS                           | Speeds up styling; ensures mobile responsiveness out of the box.  |
| **State Management**   | React Context + `localStorage`         | $0 backend cost. Bypasses the need for a database, Auth, or APIs. |
| **PDF Generation**     | `react-to-pdf` or `html2pdf.js`        | Client-side rendering. No server required to build the PDFs.      |
| **Hosting**            | Vercel or Netlify (Free Tier)          | Free, continuous deployment directly from a GitHub repository.    |
| **Analytics**          | Google Analytics / PostHog (Free Tier) | Tracks completion rates and bounce rates at no cost.              |

## 9. Timeline Estimate (1 Week)

| Day       | Focus Area        | Deliverables                                                    |
| --------- | ----------------- | --------------------------------------------------------------- |
| **Day 1** | Scaffolding & UI  | Initialize Next.js, set up Tailwind, build basic landing UI.    |
| **Day 2** | Form Components   | Build inputs for Contact, Education, and Skills.                |
| **Day 3** | Complex Forms     | Build dynamic inputs for Experience (add/remove/reorder).       |
| **Day 4** | Live Preview      | Implement the ATS-friendly template and link it to form state.  |
| **Day 5** | PDF & Persistence | Hook up `localStorage` autosave and client-side PDF export.     |
| **Day 6** | Polish & QA       | Mobile responsiveness testing, bug fixing, edge-case handling.  |
| **Day 7** | Launch            | Deploy to Vercel, integrate analytics, share on forums/socials. |

## 10. Risk Assessment

- **PDF Rendering Glitches:** Client-side PDF generation can sometimes cut off text awkwardly between pages.
- _Mitigation:_ Stick to a strict 1-page template constraint for the MVP, or heavily test page-break CSS properties (`page-break-inside: avoid`).

- **Mobile Usability:** Filling out long forms on mobile is inherently tedious.
- _Mitigation:_ Ensure input fields are large, use appropriate mobile keyboards (e.g., `type="email"`), and break the form into accordions or logical steps.

- **Data Loss:** Because we are relying on `localStorage`, users who clear their cache or switch devices will lose their CV data.
- _Mitigation:_ Add a clear, brief disclaimer on the UI stating: _"Your data is saved locally to this browser."_

---

## Sources & Methodological Foundations

- **MVP Framework & Validation:** Ries, E. (2011). _The Lean Startup_. Crown Books. (Principles of rapid validation and minimum viable product constraints).
- **User Story Mapping:** Patton, J. (2014). _User Story Mapping: Discover the Whole Story, Build the Right Product_. O'Reilly Media. (Formatting and structuring user narratives for Agile development).
- **ATS Compatibility Standards:** Data referenced aligns with standard technical requirements for Applicant Tracking Systems (e.g., utilizing standard standard fonts, avoiding complex tables/columns), mirroring guidelines published by career service organizations and HR software developers (like Workday and Taleo parsing logic).
- **UI/UX Heuristics:** Nielsen, J. (1994). _10 Usability Heuristics for User Interface Design_. Nielsen Norman Group. (Applied to real-time feedback and state persistence).
