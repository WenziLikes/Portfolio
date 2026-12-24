# Visual Gallery

[← Back to documentation hub](./README.md)

This gallery contains dated repository snapshots across desktop, mobile, theme, content, and legal surfaces. The images support release review and visual comparison; they are not continuous proof of the currently deployed site's state.

Use it for:

- release reviews
- documentation handoff
- design comparisons
- content verification

## Refresh Metadata

| Field | Value |
| --- | --- |
| Last refreshed | 2026-12-23 (FlipClock Display desktop and mobile), 2026-12-15 (experience, projects, VM One and resume) |
| Source state | The new FlipClock captures show the 1.2.0 product page. Earlier December captures were published with [the product-page update](https://github.com/WenziLikes/Portfolio/commit/d1dffcd) and show VM One 0.1.81 and FlipClock Display 1.2.0. The footer is from the [VM One portfolio update](https://github.com/WenziLikes/Portfolio/commit/10263bd). The homepage, privacy page, and menu captures are from the [November documentation update](https://github.com/WenziLikes/Portfolio/commit/f298767). |
| Capture command | `npm run docs:screenshots` |
| Desktop viewport | 1280 × 800 |
| Mobile viewport | 390 × 844 |
| Capture controls | Local Vite development server, explicit light/dark theme, analytics consent set to denied, screenshot animations disabled, and the external VMNorth chat script blocked |
| Artifact scope | Release-support files in `docs/assets/`; they are not copied into the production `build/` by default |

These screenshots document the captured portfolio UI. Use the [chat checks in the release checklist](./release-checklist.md#6-privacy-and-external-services) to review the launcher and panel on a deployed site.

## Desktop

### Homepage hero, dark theme

![Homepage hero dark](./assets/home-hero-desktop.png)

### Homepage hero, light theme

![Homepage hero light](./assets/home-hero-light-desktop.jpg)

### Experience section

![Experience section desktop](./assets/experience-desktop.jpg)

### Projects section

![Projects section desktop](./assets/projects-section-desktop.png)

### VM One product page

![VM One booking and studio dashboard on desktop](./assets/vm-one-desktop.png)

### Footer, light theme

![Footer light theme](./assets/footer-light-desktop.jpg)

### Privacy page

![Privacy page desktop](./assets/privacy-desktop.jpg)

### FlipClock Display product page

![FlipClock Display product page](./assets/flipclock-desktop.png)

## Mobile

### Homepage hero

![Homepage hero mobile](./assets/home-hero-mobile.png)

### Resume page

![Resume mobile](./assets/resume-mobile.png)

### Mobile menu open

![Mobile menu open](./assets/mobile-menu-open.jpg)

### Projects on mobile

![Projects mobile](./assets/projects-mobile.png)

### VM One product page

![VM One product page on mobile](./assets/vm-one-mobile.png)

### FlipClock Display on mobile

![FlipClock Display on a phone](./assets/flipclock-mobile.png)

## Maintenance

Install Chromium with `npm run test:e2e:install` before the first capture. Run `npm run docs:screenshots` when a captured UI state changes, review every generated image, and update the refresh date and source reference. The screenshot runner and static E2E server both use port 4181, so run them separately.
