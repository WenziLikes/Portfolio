# HR and Hiring Overview

[← Back to documentation hub](./README.md)

## Purpose

This document is the recruiter-friendly summary of the portfolio project and the candidate profile it represents.

Use it when reviewing the repository for hiring, screening, interview preparation, leadership sharing, or GitHub-based candidate evaluation.

## Candidate Profile

| Category | Details |
| --- | --- |
| Name | Viacheslav Murakhin |
| Role | Full Stack Developer |
| Core technologies | React, TypeScript, Next.js, React Native, PostgreSQL, Java, Spring Boot |
| Additional strengths | Responsive UI, frontend architecture, testing, static deployment, documentation discipline, production polish |
| Work preference | Full-time and contract roles with remote product teams, startups, and software companies |
| Target markets | Canada, the United States, and Europe |
| Languages | English, Polish, Russian, Ukrainian |
| Timezone fit | Toronto-based, with strong overlap for North America and useful morning overlap for Europe |

## What This Portfolio Demonstrates

- Product-minded frontend work rather than a simple personal homepage.
- A repository that is organized like maintainable application code, not just a visual mockup.
- Consistent presentation of profile, resume, projects, legal pages, and SEO metadata from centralized content sources.
- Evidence of both UI craft and engineering discipline: responsive layout, theme support, local state persistence, route handling, SEO, and automated verification.

## Project Evidence at a Glance

| Project | Focus | What it proves |
| --- | --- | --- |
| [VM One](https://viacheslavmurakhin.com/vm-one) | Next.js, React Native, Expo, TypeScript, PostgreSQL | Released 0.1.83 for iPhone and iPad. The app supports passkeys and email codes. Older booking alerts now open the assigned visit. PostgreSQL prevents double bookings across 12 service industries. |
| VM North | React 19, TypeScript, Node.js, PostgreSQL, SSE, WebAuthn, Docker | Multilingual product-platform delivery, real-time visitor chat, project intake, passkey-first administration, and production operations |
| FlipClock Display | React, TypeScript, Tauri, Rust, Canvas 2D | [Mac App Store 1.2.0](https://viacheslavmurakhin.com/flipclock) with scheduled launch and OLED protection. The [1.4.0 preview](./visual-gallery.md#flipclock-display-product-page) adds free iCloud Keychain sync for 11 settings and an expanded Pro forecast. Version 1.1.0 for iPhone and iPad is in preview. |
| CRM Dashboard | React, TypeScript, Spring Boot | Internal tooling, admin UX, reporting flows, and maintainable operations interfaces |
| E42 Store | React, TypeScript, Java, Spring Boot | Full-stack commerce delivery, auth, catalog, cart, checkout, and backend integration |
| Portfolio | React, TypeScript, Vite, Playwright, Vitest | Personal branding, SEO, responsive design, release readiness, and documentation quality |

## Review Signals

When reviewing the live site or repository, the strongest signals are:

- clear role positioning and technical specialization
- direct access to a routed resume page and a PDF delivered through browser download or the installed iOS Share/Save flow
- project cards that describe scope, stack, and evidence clearly
- regional landing pages for Canada, USA, and Europe that show deliberate market targeting
- legal and privacy pages that show production awareness
- documentation and tests that indicate maintenance discipline rather than one-off demo work

## How to Review the Portfolio Quickly

### 3-minute review

1. Open the homepage and review the hero summary.
2. Open `/projects` and scan the six showcased projects: VM One, VM North, FlipClock Display, CRM Dashboard, E42 Store, and Portfolio.
3. Open `/resume` and compare the experience summary to the project evidence.

### 10-minute review

1. Review the portfolio homepage.
2. Review the VM One and FlipClock Display App Store listings from `/projects`. Open the [VM One case study](https://viacheslavmurakhin.com/vm-one) from the footer to see both sides of a booking without signing in. Review the VM North site and the E42 Store and Portfolio repositories. CRM Dashboard has no public repository link.
3. Open `/resume`.
4. Open one of `/canada`, `/usa`, or `/europe` to see market-specific positioning.
5. Review the [project README](../README.md) for engineering scope and release readiness.
6. Check the [visual gallery](./visual-gallery.md) for additional UI states.

## Good Interview Follow-Ups

- Ask how the portfolio keeps homepage, resume, regional pages, and SEO copy aligned without duplication.
- Ask how static prerendering was combined with `BrowserRouter`.
- Ask which parts of the project are optimized specifically for recruiters versus maintainers.
- Ask how testing and release docs reduce regressions in a portfolio that still behaves like a product.
- Ask which project best represents current production engineering ability and why.

## Repository Signals for Hiring Managers

Strong positive signals in this repository:

- clear code organization
- maintained documentation for engineering and release work
- deliberate SEO and metadata handling
- evidence of responsive QA and browser testing
- explicit ownership, privacy, and release posture
- ability to present the same candidate story to both human reviewers and search/discovery surfaces

## Contact and Resume Surfaces

The project exposes the candidate through several aligned surfaces:

- homepage summary
- routed `/resume` page
- PDF in `public/documents/viacheslav-murakhin-resume.pdf`, downloaded by standard browsers and offered through the native Share/Save sheet in a supported installed iOS web app, with a separate-view fallback
- regional landing pages for Canada, USA, and Europe

That alignment is intentional and makes the portfolio suitable both as a live website and as a GitHub review artifact.
