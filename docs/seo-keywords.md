# SEO Keywords

## When a page changes

Set `lastModified` in [SITEMAP_ROUTES](../src/seo.ts) for each indexed page whose primary content or meaningful metadata changed. Use the Toronto calendar date of the edit. Keep app release dates in the product records. Deployment, test reruns and edits to repository documentation leave the sitemap unchanged.

The initial dates come from the available Git history. December 14 is the earliest preserved content snapshot for the home, about, expertise and three regional pages (`10263bd`). The experience timeline changed December 23 (`f4a5fbe`). The FlipClock support page changed December 27. Projects, the résumé, VM One and FlipClock changed December 26 (`70c2408`, `2b97d45`, `4f75e52`). Update the date assertions in [SEO tests](../src/seo.test.ts) when revising the pages covered by them.

[← Back to documentation hub](./README.md)

## Purpose

This document tracks the current SEO direction for the portfolio so future copy updates stay aligned with the live route structure, search intent, and regional hiring positioning.

## Reference Date

Strategy snapshot updated for the December 15, 2026 product-page release.

## Priority 1

These are the highest-value phrases because they match the portfolio's real stack, role, and hiring intent.

- `full stack developer`
- `react developer`
- `typescript developer`
- `frontend developer`
- `full stack developer portfolio`
- `react developer portfolio`

## Priority 2

These support the core cluster and expand intent coverage for technical and hiring-focused queries.

- `react typescript developer`
- `full-stack typescript developer`
- `javascript developer portfolio`
- `java spring boot developer`
- `frontend architecture`
- `remote full stack developer`
- `remote developer canada`
- `remote developer united states`
- `remote developer europe`

## Priority 3

These help with project and portfolio-intent searches.

- `typescript portfolio`
- `frontend portfolio`
- `software developer portfolio`
- `web developer portfolio`
- `react projects portfolio`

## Route Mapping

| Surface | Main keyword focus |
| --- | --- |
| `/` | `full stack developer`, `react developer`, `typescript developer` |
| `/about` | `react developer`, `frontend developer`, `full stack developer` |
| `/expertise` | `react typescript developer`, `frontend architecture`, `java spring boot developer`, `remote full stack developer` |
| `/experience` | `full stack experience`, `react typescript developer`, `frontend developer` |
| `/projects` | `react developer portfolio`, `typescript portfolio`, `software developer portfolio` |
| `/vm-one` | `VM One`, `appointment booking`, `studio calendar`, `iPhone`, `iPad` |
| `/resume` | `full stack developer`, `react developer`, `typescript developer`, `java spring boot developer` |
| `/flipclock` | `FlipClock Display`, `macOS flip clock`, `fullscreen clock for Mac`, `Mac App Store` |
| `/flipclock/support` | `FlipClock Display support`, product setup, and troubleshooting |
| `/canada` | `full stack developer canada`, `react developer canada`, `remote developer canada` |
| `/usa` | `full stack developer usa`, `react developer usa`, `remote developer usa` |
| `/europe` | `full stack developer europe`, `react developer europe`, `remote developer europe` |

## Positioning Rules

- Prefer globally understandable role and stack terms over regional phrasing.
- Keep `React`, `TypeScript`, `Java`, and `Spring Boot` visible across homepage, projects, resume, and metadata.
- Use region references naturally around availability and collaboration scope: `Canada`, `United States`, `North America`, and `Europe`.
- Use portfolio language that reads naturally to hiring managers, founders, and product teams first.
- Avoid keyword repetition without adding meaning.

## International SEO Guardrails

- Keep the public site in clear English-first copy until real localized pages exist.
- Regional pages emit the same alternate set from [`src/content/marketPages.ts`](../src/content/marketPages.ts). The mappings are `en-CA` → `/canada`, `en-US` → `/usa`, `en` → `/europe`, and `x-default` → `/`. The root document currently has no alternate tags of its own.
- The sitemap includes `/vm-one`, `/flipclock`, and `/flipclock/support`. Portfolio privacy/copyright and FlipClock privacy/terms are `noindex,follow`. See the route lists in [`src/seo.ts`](../src/seo.ts).
- Prefer truthful international signals such as `areaServed`, contact language support, and visible availability copy over fake location pages.
- Regional pages should differ in hiring intent and collaboration framing, not invent a different technical profile for each market.

## Content Intent Notes

- Homepage should target broad professional search intent.
- `Expertise` should target stack and capability intent.
- `Projects` should target portfolio and proof-of-work intent.
- `Resume` should support hiring and recruiter intent.
- `/vm-one` supports App Store discovery and portfolio review of the booking flow. Both product overview pages emit `SoftwareApplication` markup.
- `/flipclock` should support branded product discovery and Mac App Store download intent.
- `/canada`, `/usa`, and `/europe` should target regional hiring intent while still reinforcing the same core stack and role.

## Useful Sources

- [Google Search Central: helpful content update](https://developers.google.com/search/blog/2022/08/helpful-content-update)
- [Google Search Central: Discover guidance](https://developers.google.com/search/docs/appearance/google-discover)
