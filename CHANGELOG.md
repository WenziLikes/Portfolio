# Changelog

[← Back to documentation hub](./docs/README.md)

Dates below refer to milestones on the portfolio's `main` branch. VM One and FlipClock Display have their own App Store release histories.

Future releases should add an entry at the top and may use the [release notes template](./docs/release-notes-template.md) for verification and rollback detail.

## 2026-12-29 UTC

- Compared free and unlocked themes on iPhone and iPad in the FlipClock case study and support page. Updated the Mac 1.4.0 preview video and poster.
- Replaced both VM One studio examples with captures from 0.1.83 (153). The appointment uses sample data.
- Restored the Projects heading immediately when returning from a case study.
- Added browser checks for all four theme images and their links, the five pricing screens, and the preview video.

## 2026-12-28 UTC

- Added links to both case studies from Projects, return links above and below each overview, and developer notes for [FlipClock Display](https://viacheslavmurakhin.com/flipclock#developer-notes) and [VM One](https://viacheslavmurakhin.com/vm-one#developer-notes).
- Shared the [catalog and layout](./PRODUCTS.md) with the studio. Both pages use a dark palette and restore the visitor's theme on return.
- Updated VM One to 0.1.83 (153). Older booking alerts now show the matching appointment. The simulator examples retain their capture version.
- Refreshed desktop and mobile screenshots of the project list and both product pages.

## 2026-12-27

- Added five [FlipClock Pro screenshots](https://viacheslavmurakhin.com/flipclock/support#pro-preview) showing annual plans on Mac, iPad and iPhone, a lifetime purchase on iPhone and the landscape layout. The development preview uses sample prices.
- Explained how to restore purchases. Updated weather help for the development build. Steady wind audio starts at 15 km/h and stronger gusts become audible from 25 km/h.
- Added a repeatable [desktop and mobile capture](docs/visual-gallery.md) that checks the five previews and their full-size links before saving the gallery.

## 2026-12-26

- Added iPhone sign-in and schedule examples to VM One and iPhone and iPad previews to FlipClock. Added repeatable desktop and phone captures and tests for both galleries.
- Identified the simulated iCloud connection and linked the Mac terms to mobile help and privacy controls.

- Refreshed the VM One case, Projects, metadata and tests for the December 24 release of 0.1.82 (152). Specialists can open assigned visits from alerts and use passkeys or email codes on supported devices.
- Added iPhone and iPad help and privacy sections for the FlipClock preview. Documented local widget storage, optional iCloud sync and removal controls. Updated desktop and mobile screenshots using local builds.

- Updated the FlipClock case study, project card, gallery and both résumé formats to cover the Mac 1.4.0 preview. The download still points to version 1.2.0.
- Added iCloud setup and privacy guidance. Sync for 11 display settings is optional and free. The expanded WeatherKit forecast requires Pro.

## 2026-12-23

- Updated the VM One case study, project cards and web and PDF resumes with passkey sign-in and specialist alerts. The store version still reflects Apple’s public listing.

- Updated the FlipClock Display case study, project card and both formats of the resume. The released clock uses a 1.2.0 screenshot.
- Added a separate WeatherKit prototype gallery with rain, sunset and snow, using demo forecasts. The three scenes use a [CC0 photograph by Cam Adams](https://commons.wikimedia.org/wiki/File%3ALake_along_jagged_mountains_%28Unsplash%29.jpg).
- Identified the public FlipClock repository as project documentation and screenshots. Added mobile gallery coverage.

## 2026-12-15

[`10263bd`](https://github.com/WenziLikes/Portfolio/commit/10263bd) and [`d1dffcd`](https://github.com/WenziLikes/Portfolio/commit/d1dffcd) were published on `main`.

### Added

- Featured VM One on the projects page and in the resume. The public `/vm-one` case study shows the booking flow and studio calendar on web and mobile with demo data.
- Linked the VM One card, case study, and both resume formats directly to the App Store listing for iPhone and iPad.
- Matched the VM One product page to FlipClock Display with shared navigation, release details and download actions. Kept the four booking screenshots and added links to VM One support, privacy and terms.

### Changed

- Aligned the FlipClock Display version and release date with Mac App Store version 1.2.0 and summarized the release highlights on the product page.

### Fixed

- Project previews fit phone screens, and the desktop card layout adapts to the available width beside the sidebar.

## 2026-11-26

- The VM North shortcut opens the public studio website at `https://vmnorth.com` ([PR #10](https://github.com/WenziLikes/Portfolio/pull/10)).

## 2026-11-22

- Updated the FlipClock Display landing page, release metadata, icon, preview, and Free/Pro description for version 1.0.6.
- Aligned the FlipClock support, privacy, and terms pages with the current Mac App Store weather and location behavior.
- Refreshed the documentation screenshots and the VMNorth project description.

## 2026-11-21

### Fixed

- Restored the desktop VMNorth launcher hover label, added a stubbed Playwright regression for the launcher, and pinned the browser CI job to Ubuntu 24.04 ([`f2fa01b`](https://github.com/WenziLikes/Portfolio/commit/f2fa01b)).

## 2026-08-31

[Documentation and release checks](https://github.com/WenziLikes/Portfolio/pull/5) and [Node 24-compatible GitHub Actions](https://github.com/WenziLikes/Portfolio/pull/6).

### Added

- Added GitHub Actions gates for Vitest, the production build, static-artifact smoke testing, Playwright, and Markdown links.
- Added a production-like static server and smoke test covering direct route artifacts, robots metadata, a real HTTP `404`, `_headers`, `_redirects`, SEO files, and resume-PDF consistency.
- Added `SECURITY.md`, private-vulnerability-reporting guidance, issue forms, a pull-request template, and contributor guidance.
- Added a pinned Node.js runtime, exact Node/npm engine requirements, a mobile homepage gallery capture, and this changelog.
- Updated the checkout, Node setup, and artifact-upload actions to v6.

### Changed

- Updated the Portfolio privacy notice and engineering documentation for the always-loaded VMNorth chat boundary, including request metadata, sessions, messages, attachments, storage, retention, deletion, and its independence from GA4 consent.
- Updated FlipClock Display to version 1.0.4 and aligned product schema, support, privacy, and terms with Apple WeatherKit and Apple geocoding in the Mac App Store build.
- Made resume export synchronize and byte-verify the PDF in both `public/documents/` and `build/documents/`.
- Moved Playwright release checks from the Vite development server to the built static artifact and documented Chromium installation before browser-based tasks.
- Documented the actual Cloudflare Pages branch, runtime, build, output, environment, preview, custom-domain, verification, and rollback contract.
- Removed the unavailable public CRM repository link while keeping the project as portfolio evidence.
- Documented standard-browser PDF download behavior, the installed iOS Share/Save flow, and its separate-view fallback.

### Documentation

- Made the documentation hub fully navigable, added return links, and clarified the source of truth for Portfolio versus FlipClock legal content.
- Aligned the HR overview with all five showcased projects and split deployable artifacts from repository-only release-support evidence.
- Refreshed the dated visual gallery, reframed GA4 as an existing consent-gated capability, and added reproducible release and handoff instructions.
- Clarified the proprietary ownership position: public visibility grants no license.

## 2026-08-16

### Changed

- Removed the mobile hero card to simplify the small-screen opening layout ([`5708b2e`](https://github.com/WenziLikes/Portfolio/commit/5708b2e)).
- Added installed-iOS-web-app resume delivery through the system Share/Save sheet, with a browser-view fallback ([`f4c4f72`](https://github.com/WenziLikes/Portfolio/commit/f4c4f72)).

### Added

- Added FlipClock Display to the portfolio, resume, product routes, metadata, and supporting documentation ([`4600ddb`](https://github.com/WenziLikes/Portfolio/commit/4600ddb)).

## 2026-08-09

### Changed

- Pointed the VM North studio shortcut to the admin workspace ([`cd2a624`](https://github.com/WenziLikes/Portfolio/commit/cd2a624)).

## 2026-08-02

### Added

- Connected the portfolio to the VM North visitor-chat experience ([`8fd088c`](https://github.com/WenziLikes/Portfolio/commit/8fd088c)).

## 2026-07-27

### Added

- Added FlipClock Display support, privacy, and terms pages ([`8e43114`](https://github.com/WenziLikes/Portfolio/commit/8e43114)).

### Changed

- Served FlipClock Display routes as direct static `200` responses and added clean-path proxy handling ([`29dd866`](https://github.com/WenziLikes/Portfolio/commit/29dd866), [`0c8b00a`](https://github.com/WenziLikes/Portfolio/commit/0c8b00a)).
- Normalized route metadata for trailing-slash requests ([`ddab487`](https://github.com/WenziLikes/Portfolio/commit/ddab487)).

## 2026-06-12

### Added

- Added VM North to the portfolio project list and resume ([`192104e`](https://github.com/WenziLikes/Portfolio/commit/192104e)).

## 2026-04-07 to 2026-04-08

### Added

- Added regional hiring pages, legal routing, and expanded SEO metadata ([`3a9990c`](https://github.com/WenziLikes/Portfolio/commit/3a9990c)).

### Changed

- Refined the sidebar, hero hierarchy, section motion, resume layout, project messaging, mobile menu, mobile sections, and mobile hero presentation ([`9427e4f`](https://github.com/WenziLikes/Portfolio/commit/9427e4f), [`3210316`](https://github.com/WenziLikes/Portfolio/commit/3210316), [`7b41cf6`](https://github.com/WenziLikes/Portfolio/commit/7b41cf6), [`7e1913f`](https://github.com/WenziLikes/Portfolio/commit/7e1913f)).
- Updated the project documentation and production handoff notes ([`7e9fab9`](https://github.com/WenziLikes/Portfolio/commit/7e9fab9)).

## 2026-04-05 to 2026-04-06

### Added

- Added prerendered routes and strengthened international search metadata ([`9f39ed7`](https://github.com/WenziLikes/Portfolio/commit/9f39ed7), [`c9bc659`](https://github.com/WenziLikes/Portfolio/commit/c9bc659)).

### Changed

- Improved analytics privacy controls and consent handling ([`a051e67`](https://github.com/WenziLikes/Portfolio/commit/a051e67)).

## 2026-04-01

### Added

- Added the repeatable documentation screenshot workflow ([`2e6fef7`](https://github.com/WenziLikes/Portfolio/commit/2e6fef7)).

### Changed

- Refined navigation, theme controls, hero positioning, and the VM Studio shortcut presentation ([`a45f616`](https://github.com/WenziLikes/Portfolio/commit/a45f616), [`c4c42b3`](https://github.com/WenziLikes/Portfolio/commit/c4c42b3), [`540e141`](https://github.com/WenziLikes/Portfolio/commit/540e141)).
