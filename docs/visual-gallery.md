# Visual Gallery

**December 28 · FlipClock on iPhone and iPad 1.1.0 (15).** [Desktop comparison](assets/flipclock-themes-desktop.png) · [Mobile comparison](assets/flipclock-themes-mobile.png). The [four theme examples](https://viacheslavmurakhin.com/flipclock#pro-themes) show Free and active Pro side by side. The five plan examples remain separate. The Mac 1.4.0 preview has a new [poster](../src/assets/img/projects/flipclock-poster-140.png) and [20-second recording](../src/assets/img/projects/flipclock-preview-140.mp4) from the development interface.

**December 28 · FlipClock for Mac 1.4.0 Preview.** [Clock](../src/assets/img/projects/flipclock-clock-140-c69c481a.png) · [Schedule](../src/assets/img/projects/flipclock-schedule-140-903470e6.png) · [Background · Pro](../src/assets/img/projects/flipclock-background-140-ddec4aba.png). Captured in the development interface with simulated macOS capabilities and Pro access. The Mac App Store download remains 1.2.0.

**December 27 · FlipClock Pro preview.** [Support gallery](https://viacheslavmurakhin.com/flipclock/support#pro-preview) · [Desktop](./assets/flipclock-pro-desktop.png) · [Phone](./assets/flipclock-pro-mobile.png). Five screenshots show annual plans on Mac, iPad and iPhone, lifetime access on iPhone and the landscape layout. Prices are examples. The development build introduces sustained wind audio at 15 km/h and stronger gusts from 25 km/h. The public Mac release remains 1.2.0.

Run `npm run docs:screenshots -- --grep "five FlipClock Pro"` to refresh just these two files. The full command includes the same check. On macOS the documentation run can use installed Chrome when Playwright Chromium is missing. It opens the support page in dark mode at widths of 1280 and 390 pixels, waits for all five images to decode and checks their links. The capture covers the whole gallery section, including content below the first screen.

## December 28 UTC · Portfolio case studies

The [FlipClock Display](https://viacheslavmurakhin.com/flipclock) and [VM One](https://viacheslavmurakhin.com/vm-one) pages share their galleries with VMNorth. Use **View project** on either card, then **Back to projects** at the top or bottom of the page. The return link reads **Назад к проектам** in Russian browsers.


- **VM One 0.1.83** · [Desktop](assets/vm-one-alerts-desktop.png) · [Phone](assets/vm-one-alerts-mobile.png). The [sign-in screen](../src/assets/img/projects/vm-one-passkey-153.webp) shows passkey and email options in the 0.1.83 (153) Release build on an iPhone 16 Pro Max simulator. The [second screen](../src/assets/img/projects/vm-one-alert-153.webp) shows a fictional consultation in My schedule. A simulator-only permission prompt and a local test server enabled the notification test.
- **FlipClock 1.1.0 preview** · [Desktop](assets/flipclock-devices-desktop.png) · [Phone](assets/flipclock-devices-mobile.png). The app images come from iPhone and iPad simulators. The portrait iPad has settings below the clock. The website still links to the Mac 1.2.0 release.

Run `npm run docs:screenshots` to recapture the web layouts. The embedded app images are separate assets. Replace those from a verified application build when the interface changes.

[← Back to documentation hub](./README.md)

This gallery contains dated repository snapshots across desktop, mobile, theme, content, and legal surfaces. The images support release review and visual comparison; they are not continuous proof of the currently deployed site's state.

Use it for:

- release reviews
- documentation handoff
- design comparisons
- content verification

[Desktop résumé](./assets/resume-desktop.png) · [Current PDF](../public/documents/viacheslav-murakhin-resume.pdf)

The FlipClock entry labels the movable forecast and iCloud Keychain sync as a 1.4.0 preview. [Desktop detail](./assets/resume-flipclock-desktop.png) · [Phone detail](./assets/resume-flipclock-mobile.png). The [General settings image](../src/assets/img/projects/flipclock-sync.jpg) shows the Mac, iPhone and iPad label with simulated sync.

[What’s new in VM One 0.1.83 on desktop](./assets/vm-one-updates-desktop.png) · [Mobile](./assets/vm-one-updates-mobile.png)

## Refresh Metadata

| Field | Value |
| --- | --- |
| Last refreshed | 2026-12-28 UTC · Projects, VM One and FlipClock Display. 2026-12-26 · Résumé |
| Source state | VM One 0.1.83 (153) was released on December 28 UTC. Tapping an older booking alert now shows the appointment. FlipClock Display is available at 1.2.0 on Mac. The expanded Pro forecast is a 1.4.0 preview. FlipClock 1.1 for iPhone and iPad is also in preview. The experience view dates from December 23. Earlier home, footer and navigation captures are retained for comparison. |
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

[See the expanded Pro forecast on desktop](./assets/flipclock-preview-desktop.png)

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

[See the expanded Pro forecast on mobile](./assets/flipclock-preview-mobile.png)

## Maintenance

Install Chromium with `npm run test:e2e:install` before the first capture. Run `npm run docs:screenshots` when a captured UI state changes, review every generated image, and update the refresh date and source reference. The screenshot runner and static E2E server both use port 4181, so run them separately.
