import {isAnalyticsEnabled} from "../utils/analytics"
import flipClockPreview from "../assets/img/projects/flipclock-clock-140-c69c481a.png"
import {FLIP_CLOCK_PRODUCT} from "./flipClock"
import {MARKET_ROUTE_META, type MarketAlternateLink} from "./marketPages"
import {VM_ONE} from "./vmOne"

export interface MainSection {
    id: "home" | "about" | "expertise" | "experience" | "projects"
    label: string
}

export type MainSectionId = MainSection["id"]

export interface ExternalNavLink {
    displayTitle: string
    href: string
    id: "vm-studio"
    label: string
    subtitle?: string
}

export interface SocialLink {
    id: "email" | "phone" | "github" | "linkedin"
    href?: string
    label: string
    text: string
    external?: boolean
}

export interface AboutPrinciple {
    title: string
    text: string
}

export interface ExperienceTimelineItem {
    company: string
    description: string
    period: string
    role: string
}

export interface ExpertiseItem {
    eyebrow: string
    keywords: string[]
    text: string
    title: string
}

export interface ResumeSkill {
    label: string
    value: string
}

export interface ResumeExperienceItem {
    bullets: string[]
    link?: {
        href: string
        label: string
    }
    period: string
    role: string
    title: string
}

export interface LegalSection {
    paragraphs?: string[]
    title: string
    bullets?: string[]
}

export interface RouteMetaEntry {
    alternates?: readonly MarketAlternateLink[]
    description: string
    keywords?: readonly string[]
    ogLocale?: string
    ogImageAlt?: string
    ogImageHeight?: number
    ogImagePath?: string
    ogImageWidth?: number
    ogType?: "profile" | "website"
    path: string
    robots?: string
    title: string
}

export const SITE_META = {
    author: "Viacheslav Murakhin",
    description: "Full stack developer portfolio of Viacheslav Murakhin. React, TypeScript, Java, and Spring Boot work for remote product teams across Canada, the United States, and Europe.",
    language: "en",
    name: "Viacheslav Murakhin",
    ogImageAlt: "Portfolio preview for Viacheslav Murakhin",
    ogImageHeight: 842,
    ogImagePath: "/seo-preview.jpg",
    ogImageWidth: 1200,
    shortName: "VM Portfolio",
    title: "Viacheslav Murakhin | Full Stack Developer Portfolio",
    url: "https://viacheslavmurakhin.com",
} as const

export const TARGET_MARKETS = ["Canada", "United States", "Europe"] as const
export const TARGET_MARKETS_TEXT = "Canada, the United States, and Europe"
export const PROFESSIONAL_LANGUAGE_CODES = ["en", "pl", "ru", "uk"] as const
export const PROFESSIONAL_LANGUAGE_LABELS = ["English", "Polish", "Russian", "Ukrainian"] as const
export const DEFAULT_SITE_KEYWORDS = [
    "full stack developer",
    "react developer",
    "typescript developer",
    "frontend developer",
    "java spring boot developer",
    "developer portfolio",
    "remote developer",
    "North America",
    "Canada",
    "United States",
    "Europe",
] as const

export const COPYRIGHT_YEAR = "2026"
export const COPYRIGHT_NOTICE = `© ${COPYRIGHT_YEAR} ${SITE_META.name}. All rights reserved.`

export const PROFILE = {
    availability: `Open to full-time and contract roles with remote product teams across ${TARGET_MARKETS_TEXT}.`,
    firstName: "Viacheslav",
    fullName: "Viacheslav Murakhin",
    lastName: "Murakhin",
    location: "Remote-first | North America & Europe",
    phone: "+1 (437) 557-9029",
    phoneHref: "tel:+14375579029",
    primaryDomain: SITE_META.url,
    role: "Full Stack Developer",
    roleLine: "React | TypeScript | Java | Spring Boot",
    summary: `Full stack developer building React and TypeScript frontends, Java and Spring Boot backends, and scalable web applications for remote product teams across ${TARGET_MARKETS_TEXT}.`,
} as const

export const MAIN_SECTIONS: MainSection[] = [
    {id: "home", label: "Home"},
    {id: "about", label: "About"},
    {id: "expertise", label: "Expertise"},
    {id: "experience", label: "Experience"},
    {id: "projects", label: "Projects"},
]

export const EXTERNAL_NAV_LINKS: ExternalNavLink[] = [
    {
        displayTitle: "VM NORTH",
        href: "https://vmnorth.com",
        id: "vm-studio",
        label: "Vm North",
        subtitle: "DIGITAL PRODUCT STUDIO",
    },
]

export const SOCIAL_LINKS: SocialLink[] = [
    {
        id: "email",
        label: "Email",
        text: "Email",
    },
    {
        href: PROFILE.phoneHref,
        id: "phone",
        label: "Phone",
        text: PROFILE.phone,
    },
    {
        external: true,
        href: "https://github.com/WenziLikes",
        id: "github",
        label: "GitHub",
        text: "GitHub",
    },
    {
        external: true,
        href: "https://www.linkedin.com/in/viacheslav-murakhin",
        id: "linkedin",
        label: "LinkedIn",
        text: "LinkedIn",
    },
]

export const ABOUT_PRINCIPLES: AboutPrinciple[] = [
    {
        title: "Build",
        text: "I create interfaces that feel intuitive, responsive, and polished in real use.",
    },
    {
        title: "Structure",
        text: "I write clean, scalable code that stays easy to extend as products grow.",
    },
    {
        title: "Ship",
        text: "I focus on production readiness: performance, accessibility, testing, and details that hold up after launch.",
    },
]

export const ABOUT_STACK = ["React", "TypeScript", "Next.js", "React Native", "Java", "Spring Boot", "SCSS Modules", "Vitest", "Playwright"]

export const ABOUT_COPY = {
    eyebrow: "About",
    intro: "I am a full stack developer building React and TypeScript products that are clear for users, reliable in code, and ready to scale for teams across North America and Europe.",
    quote: "I build React and TypeScript products that feel polished for users and stay maintainable for teams.",
    paragraphs: [
        "My work connects interface, logic, and product thinking. I design and build full stack web applications with React, TypeScript, Java, and Spring Boot, focusing on experiences that load fast, feel intuitive, and support real business goals for distributed teams.",
        "I work with product teams across Canada, the United States, and Europe on frontend architecture, reusable UI systems, and production-ready delivery. I care about long-term maintainability, accessibility, performance, and code that stays easy to extend.",
    ],
} as const

export const EXPERTISE_COPY = {
    eyebrow: "Expertise",
    lead: `Product delivery for modern teams, startups, and software products across ${TARGET_MARKETS_TEXT}.`,
    summary: "I help teams build clear user-facing experiences, strengthen TypeScript codebases, and ship full-stack features that hold up in production for international product work.",
    title: "React, TypeScript, and full stack expertise",
} as const

export const EXPERTISE_SIGNALS = [
    "React developer",
    "TypeScript developer",
    "Full stack developer",
    "Frontend architecture",
    "Java & Spring Boot",
    "Product teams",
    "North America & Europe",
] as const

export const EXPERTISE_ITEMS = [
    {
        eyebrow: "React Developer",
        keywords: ["React developer", "Product teams"],
        text: "I build responsive React interfaces for product teams that care about UX, maintainability, and release quality. That includes reusable components, routed flows, responsive layouts, and details that improve real-world usability.",
        title: "React product interfaces that feel polished",
    },
    {
        eyebrow: "TypeScript Systems",
        keywords: ["TypeScript developer", "Frontend architecture"],
        text: "I use TypeScript to keep frontend systems easier to scale, refactor, and maintain. My focus is clean component structure, predictable state, and architecture that stays understandable as features grow.",
        title: "TypeScript frontend systems that stay maintainable",
    },
    {
        eyebrow: "Full Stack Delivery",
        keywords: ["Full stack developer", "Java & Spring Boot"],
        text: "I work across frontend and backend delivery, connecting React and TypeScript clients with Java and Spring Boot services, business logic, and relational data flows so features ship end to end.",
        title: "Full stack execution from UI to backend logic",
    },
] satisfies ExpertiseItem[]

export const EXPERIENCE_TIMELINE: ExperienceTimelineItem[] = [
    {
        company: "Independent Product Work",
        description: "Published VM One for iPhone and iPad on the App Store and FlipClock Display on the Mac App Store. Built VM One’s booking calendar, passkey sign-in and staff alerts, plus VM North’s real-time chat and admin tools.",
        period: "2024 - Present",
        role: "Full Stack Developer",
    },
    {
        company: "Freelance & Client Projects",
        description: "Delivered client-facing websites and internal dashboards as a frontend and full stack developer, with focus on responsive UI, reporting, maintainability, and release quality.",
        period: "2020 - 2024",
        role: "Frontend / Full Stack Developer",
    },
    {
        company: "Engineering Background",
        description: "Built a disciplined technical foundation through engineering education and regulated operations work before moving fully into software delivery.",
        period: "2018 - 2020",
        role: "Technical Operations",
    },
]

export const RESUME_PROFILE = `Full Stack Developer with 4+ years of experience building web, mobile and desktop applications. Published VM One for iPhone and iPad and FlipClock Display for macOS. Built booking, commerce and admin tools with Next.js, React Native, PostgreSQL, Java and Spring Boot. Open to remote work across ${TARGET_MARKETS_TEXT}.`

export const RESUME_SKILLS: ResumeSkill[] = [
    {
        label: "Languages / Runtime",
        value: "HTML5, CSS3 / SCSS / Sass, JavaScript, TypeScript, Java, Rust, Node.js",
    },
    {
        label: "Frameworks / Libraries",
        value: "React, Next.js, React Native, Expo, React Router, Redux, Three.js, Tauri v2, Spring Boot, Spring Security, Hibernate, JDBC",
    },
    {
        label: "Build Tools / Testing",
        value: "Vite, pnpm, npm, Maven, Gradle, Vitest, Playwright, ESLint",
    },
    {
        label: "Rendering / Runtime",
        value: "Canvas 2D, Server-Sent Events, Tauri desktop runtime, Mac App Store distribution",
    },
    {
        label: "Databases",
        value: "PostgreSQL, MySQL, Firebase",
    },
    {
        label: "Tools / Delivery",
        value: "IntelliJ IDEA, VS Code, Terminal, Bash, Vim, Git, GitHub Actions",
    },
    {
        label: "Containerization",
        value: "Docker, Docker Compose, Caddy/VPS deployment",
    },
    {
        label: "Languages Spoken",
        value: "English, Polish, Russian, Ukrainian",
    },
]

export const RESUME_EXPERIENCE: ResumeExperienceItem[] = [
    {
        bullets: [
            "Published VM One for iPhone and iPad on the App Store using React Native, Expo and TypeScript.",
            "Built booking for 12 industries with passkeys and email codes on web, iPhone and iPad.",
            "Prevented double bookings with PostgreSQL row locks and tested concurrent requests for the last slot.",
            "Routed push alerts to each specialist’s schedule and matched cancellations to waitlisted clients.",
        ],
        link: {
            href: VM_ONE.appStoreUrl,
            label: "View on App Store",
        },
        period: "2026 - Present",
        role: "Full Stack Developer",
        title: `${VM_ONE.name} Booking Platform`,
    },
    {
        bullets: [
            "Built a multilingual digital product studio platform with React 19, React Router 7, TypeScript, Vite, CSS Modules, and Three.js visual effects.",
            "Implemented a custom Node.js backend with PostgreSQL-backed visitor chat, SSE live updates, attachments, session restore, project brief intake, and email follow-up.",
            "Developed a passkey-first admin workspace with TOTP fallback, recovery codes, auth audit logging, profile management, and portfolio publishing tools.",
            "Prepared production delivery with Docker, Caddy/VPS deployment docs, GitHub Actions CI, smoke checks, health endpoints, and release runbooks.",
        ],
        link: {
            href: "https://vmnorth.com",
            label: "Project Site",
        },
        period: "2026 - Present",
        role: "Full Stack Developer",
        title: "VM North Product Platform",
    },
    {
        bullets: [
            "Developed a full-featured eCommerce application from scratch.",
            "Implemented user authentication, catalog management, cart flows, and checkout logic.",
            "Integrated backend services and relational data flows using React, TypeScript, Java, and Spring Boot.",
            "Structured reusable components and business logic so the product stayed maintainable as features expanded.",
        ],
        link: {
            href: "https://github.com/WenziLikes/E42-StoreEcommerce",
            label: "GitHub Project",
        },
        period: "2024 - Present",
        role: "Full Stack Developer",
        title: "E42 Store Ecommerce Project",
    },
    {
        bullets: [
            "Published FlipClock Display on the Mac App Store using React, TypeScript, Tauri v2, Rust and Swift.",
            "Built a Canvas 2D clock that applies layout and theme changes without restarting the animation.",
            "Shipped scheduled launches, playback and call detection, OLED protection and local backgrounds. Integrated StoreKit and WeatherKit.",
            `Built the ${FLIP_CLOCK_PRODUCT.preview.macVersion} preview with a movable weather panel and two-way iCloud Keychain sync for 11 display settings.`,
        ],
        link: {
            href: FLIP_CLOCK_PRODUCT.appStoreUrl,
            label: "View on Mac App Store",
        },
        period: "2025 - Present",
        role: "Product / Desktop Developer",
        title: FLIP_CLOCK_PRODUCT.name,
    },
    {
        bullets: [
            "Built a personal portfolio focused on strong first impression, responsive layout, and direct resume access.",
            "Implemented reusable sections, route-based navigation, and a dedicated resume page for a clearer content flow.",
            "Added automated coverage with Vitest and Playwright to verify routes, cards, and mobile navigation behavior.",
        ],
        link: {
            href: SITE_META.url,
            label: "Live Portfolio",
        },
        period: "2026 - Present",
        role: "Frontend Developer",
        title: "Portfolio Project",
    },
    {
        bullets: [
            "Developed an admin dashboard for user operations, exports, and internal reporting.",
            "Implemented CRUD flows, role-based access patterns, and data management features for day-to-day product operations.",
            "Improved maintainability by organizing frontend and backend modules around reusable workflows.",
        ],
        period: "2021 - Present",
        role: "Full Stack Developer",
        title: "CRM Dashboard Project",
    },
    {
        bullets: [
            "Designed and developed a full-stack educational website from concept to production delivery.",
            "Improved website performance and usability through targeted frontend optimization and cleaner page structure.",
            "Handled implementation independently, including interface development, logic integration, and deployment preparation.",
        ],
        period: "2020",
        role: "Freelance Developer",
        title: "Freelance Project - ProfiZNO.com (Ukraine)",
    },
]

export const RESUME_CERTIFICATIONS = [
    "Java Courses - SDAcademy (Certificate of Completion)",
    "Scrum - SDAcademy (Certificate of Completion)",
    "JavaScript Course - WebDev (Verification available)",
    "Spring Boot - AmigosCode (Certificate of Completion)",
]

export const RESUME_ADDITIONAL_INFO = [
    `Open to remote collaboration across ${TARGET_MARKETS_TEXT}`,
    "Experienced with product teams, startups, and modern web delivery",
    "Focused on accessible, responsive, and maintainable product delivery",
    "Comfortable collaborating across product, frontend, and backend work",
]

export const COPYRIGHT_CONTENT: LegalSection[] = [
    {
        paragraphs: [
            `${COPYRIGHT_NOTICE} The original code, writing, layout, branding, custom graphics, and portfolio presentation on this site are protected intellectual property unless a different license is stated explicitly.`,
        ],
        title: "Ownership",
    },
    {
        bullets: [
            "Copying substantial parts of the codebase, written copy, or design system into another site or portfolio is not permitted without prior written permission.",
            "Project screenshots, mockups, and custom illustrations on this site are provided for presentation purposes only.",
            "Open-source packages used to build the site remain under their respective third-party licenses.",
        ],
        title: "Permitted and Restricted Use",
    },
    {
        paragraphs: [
            "The name Viacheslav Murakhin, the VM Portfolio presentation, and related brand elements are used to identify this website and professional work. They may not be reused in a way that implies endorsement, authorship, or affiliation.",
        ],
        title: "Brand and Attribution",
    },
    {
        paragraphs: [
            "For licensing questions, speaking requests, or permission to reuse material, contact via email before republishing any portion of this site.",
        ],
        title: "Contact",
    },
]

export const PRIVACY_CONTENT: LegalSection[] = [
    {
        paragraphs: [
            "This portfolio does not require an account to browse. It does load the VMNorth support-chat script and a VMNorth-hosted chat iframe on every route. Those resources connect to vmnorth.com even if you do not open the chat.",
            "The chat is an essential support feature and loads independently of the portfolio's optional analytics setting. The analytics choice controls Google Analytics 4 on this portfolio; it does not stop the VMNorth chat script, iframe, or technical requests needed to deliver and secure the chat.",
        ],
        title: "What Loads When You Visit",
    },
    {
        bullets: [
            "The portfolio host and VMNorth may receive standard request data such as your public IP address, browser or user-agent details, request time, requested resource, referring origin, response status, and security or diagnostic logs.",
            "The embed identifies this website with the site ID “portfolio” and can request public chat configuration and presence information from VMNorth.",
            "Simply loading the widget does not send a chat message. The information described in the next section is sent only when you choose to start or use the chat.",
        ],
        title: "Automatic Technical Data",
    },
    {
        bullets: [
            "Starting a conversation requires a name and email address. VMNorth then creates a site-aware session so the conversation can be restored and answered.",
            "Messages can include the text and files you submit, attachment names, types and sizes, timestamps, read and typing state, locale, source site, and the session data needed to deliver replies.",
            "Chat session credentials are stored in browser storage for session restore. Reset Chat removes that saved browser credential and starts the widget over, but it does not by itself delete the server-side conversation.",
            "VMNorth stores chat sessions and messages in PostgreSQL, stores attachment files separately in S3/R2-compatible object storage, and may use an email provider to send a follow-up or reply link.",
        ],
        title: "When You Use VMNorth Chat",
    },
    {
        paragraphs: [
            "VMNorth's published privacy notice does not state one fixed retention period for every chat record, attachment, or operational log. It says information is kept for as long as reasonably necessary to provide services, resolve disputes, maintain records, and meet legal obligations.",
            "To request access, correction, or deletion of chat information, email privacy@vmnorth.com and identify the email address used in the conversation and this portfolio as the source site. VMNorth may request additional information to verify the request. Clearing browser storage prevents local session restore but does not replace a server-side deletion request.",
        ],
        title: "Retention and Deletion",
    },
    {
        bullets: isAnalyticsEnabled
            ? [
                "Google Analytics 4 loads only after you allow analytics on this device.",
                "Once enabled, Google Analytics 4 may process page views, approximate location, browser, device, referral information, and selected interaction events such as resume, social, and contact link clicks to help understand how the site is used.",
                "If you allow analytics, Google Analytics can use cookies or similar browser storage to distinguish returning visitors and session activity.",
            ]
            : ["Google Analytics 4 is not enabled in this build of the portfolio."],
        title: "Optional Analytics",
    },
    {
        bullets: [
            "The site includes external links to email, phone, GitHub, and LinkedIn. Those services apply their own privacy policies after you leave this site.",
            "Google Fonts are requested from Google's CDN for typography rendering while browsing the site.",
        ],
        title: "Other Third-Party Requests",
    },
    {
        paragraphs: [
            "This notice should be reviewed before the chat data flow, retention practice, analytics settings, cookies, forms, embeds, or other third-party scripts change.",
        ],
        title: "Future Changes",
    },
]

export const ROUTE_META: Record<string, RouteMetaEntry> = {
    "/": {
        description: SITE_META.description,
        keywords: [
            ...DEFAULT_SITE_KEYWORDS,
            "full stack developer portfolio",
            "react developer portfolio",
            "remote product teams",
        ],
        ogType: "profile",
        path: "/",
        title: SITE_META.title,
    },
    "/about": {
        description: `About Viacheslav Murakhin, a React and full stack developer focused on responsive UI, TypeScript architecture, and reliable product delivery for teams across ${TARGET_MARKETS_TEXT}.`,
        keywords: [
            "about react developer",
            "full stack developer",
            "frontend developer",
            "product engineering",
            "remote developer",
            "North America",
            "Europe",
        ],
        ogType: "profile",
        path: "/about",
        title: "About | Viacheslav Murakhin",
    },
    "/copyright": {
        description: "Copyright and usage notice for the Viacheslav Murakhin portfolio website.",
        keywords: ["copyright notice", "portfolio copyright", "usage policy"],
        ogType: "website",
        path: "/copyright",
        robots: "noindex,follow",
        title: "Copyright | Viacheslav Murakhin",
    },
    "/experience": {
        description: `Selected React, TypeScript, frontend, and full stack experience from Viacheslav Murakhin across shipped web apps, internal tools, and client work for teams in ${TARGET_MARKETS_TEXT}.`,
        keywords: [
            "full stack developer experience",
            "react developer experience",
            "typescript developer experience",
            "frontend developer portfolio",
            "remote product teams",
            "North America",
            "Europe",
        ],
        ogType: "profile",
        path: "/experience",
        title: "Experience | Viacheslav Murakhin",
    },
    "/expertise": {
        description: `React, TypeScript, frontend architecture, and full stack expertise from Viacheslav Murakhin for product teams and startups across ${TARGET_MARKETS_TEXT}.`,
        keywords: [
            "react typescript developer",
            "frontend architecture",
            "java spring boot developer",
            "remote full stack developer",
            "North America",
            "Europe",
        ],
        ogType: "profile",
        path: "/expertise",
        title: "Expertise | Viacheslav Murakhin",
    },
    "/home": {
        description: SITE_META.description,
        keywords: [
            ...DEFAULT_SITE_KEYWORDS,
            "full stack developer portfolio",
            "react developer portfolio",
            "remote product teams",
        ],
        ogType: "profile",
        path: "/",
        robots: "noindex,follow",
        title: SITE_META.title,
    },
    "/vm-life": {
        title: "VM Life for iPhone | Project preview", path: "/vm-life",
        description: "See the iPhone app for organising bills, documents, tasks and dates in private testing. Explore five screenshots and developer notes.",
        keywords: ["VM Life", "iPhone", "SwiftUI", "reminders"],
        ogType: "website",
    },
    "/vm-life/support": {
        title: "VM Life support", path: "/vm-life/support",
        description: "Get help with sign-in, reminders, disconnection, export and account deletion in VM Life.",
        keywords: ["VM Life", "iPhone", "SwiftUI", "reminders"],
        ogType: "website",
    },
    "/vm-life/privacy": {
        title: "VM Life privacy policy", path: "/vm-life/privacy",
        description: "How VM Life handles account data, documents, connected services and deletion requests.",
        keywords: ["VM Life", "iPhone", "SwiftUI", "reminders"],
        ogType: "website",
        robots: "noindex,follow",
    },
    "/vm-life/terms": {
        title: "VM Life terms of use", path: "/vm-life/terms",
        description: "Terms for the VM Life personal workspace on iPhone and the web.",
        keywords: ["VM Life", "iPhone", "SwiftUI", "reminders"],
        ogType: "website",
        robots: "noindex,follow",
    },
    [VM_ONE.path]: {
        description: "Download VM One for iPhone and iPad on the App Store. Book appointments, sign in with a passkey or email code and open assigned visits from alerts.",
        keywords: ["VM One", "App Store", "iPhone", "iPad", "online booking platform", "Next.js", "React Native", "PostgreSQL"],
        ogImageAlt: VM_ONE.preview.alt,
        ogImageHeight: VM_ONE.preview.height,
        ogImagePath: VM_ONE.preview.src,
        ogImageWidth: VM_ONE.preview.width,
        ogType: "website",
        path: VM_ONE.path,
        title: "VM One for iPhone and iPad | App Store",
    },
    "/flipclock": {
        description: "Download FlipClock Display for Mac. Schedule a fullscreen clock, protect OLED displays and add optional local weather or custom backgrounds with Pro.",
        keywords: [
            "FlipClock Display",
            "macOS flip clock",
            "fullscreen clock for Mac",
            "Mac screensaver clock",
            "privacy-first weather clock",
        ],
        ogImageAlt: "FlipClock Display fullscreen clock preview",
        ogImageHeight: 750,
        ogImagePath: flipClockPreview,
        ogImageWidth: 1200,
        ogType: "website",
        path: "/flipclock",
        title: "FlipClock Display for macOS | Mac App Store",
    },
    "/flipclock/privacy": {
        description: "FlipClock Display privacy on Mac, iPhone and iPad, including location, Apple Weather, optional iCloud sync, widget storage and local data removal.",
        keywords: [
            "FlipClock Display privacy",
            "FlipClock privacy policy",
            "location and iCloud privacy on Mac, iPhone and iPad",
            "weather data privacy",
        ],
        ogType: "website",
        path: "/flipclock/privacy",
        robots: "noindex,follow",
        title: "Privacy Policy | FlipClock Display",
    },
    "/flipclock/support": {
        description: "Get help with FlipClock Display for Mac and the iPhone and iPad preview. Find setup, weather, iCloud sync and purchase guidance.",
        keywords: [
            "FlipClock Display support",
            "FlipClock support email",
            "Mac, iPhone and iPad clock help",
        ],
        ogType: "website",
        path: "/flipclock/support",
        title: "Support | FlipClock Display",
    },
    "/flipclock/terms": {
        description: "Terms of Use for the FlipClock Display macOS app, Pro purchases, subscriptions, and optional weather services.",
        keywords: [
            "FlipClock Display terms",
            "FlipClock terms of use",
            "macOS app terms",
        ],
        ogType: "website",
        path: "/flipclock/terms",
        robots: "noindex,follow",
        title: "Terms of Use | FlipClock Display",
    },
    "/privacy": {
        description: "Privacy notice for the Viacheslav Murakhin portfolio website, including the VMNorth support chat, browser storage, data requests, and analytics consent.",
        keywords: ["privacy notice", "portfolio privacy policy", "VMNorth chat privacy", "analytics consent"],
        ogType: "website",
        path: "/privacy",
        robots: "noindex,follow",
        title: "Privacy | Viacheslav Murakhin",
    },
    "/projects": {
        description: "Explore Viacheslav Murakhin's projects, including VM One for web and mobile booking, VM North, FlipClock Display for macOS, ecommerce and CRM tools.",
        keywords: [
            "react developer portfolio",
            "typescript portfolio",
            "software developer portfolio",
            "full stack projects",
            "vm one",
            "vm north",
            "frontend portfolio",
            "product engineering",
        ],
        ogType: "website",
        path: "/projects",
        title: "Projects | Viacheslav Murakhin",
    },
    "/resume": {
        description: `Resume of Viacheslav Murakhin, a full stack developer with React, TypeScript, Java, and Spring Boot experience for remote teams across ${TARGET_MARKETS_TEXT}.`,
        keywords: [
            "full stack developer resume",
            "react developer resume",
            "typescript developer resume",
            "java spring boot developer",
            "North America",
            "Europe",
        ],
        ogType: "profile",
        path: "/resume",
        title: "Resume | Viacheslav Murakhin",
    },
    "/404": {
        description: "The page you requested could not be found on the Viacheslav Murakhin portfolio website.",
        keywords: ["page not found", "portfolio 404"],
        ogType: "website",
        path: "/404",
        robots: "noindex,follow",
        title: "Page Not Found | Viacheslav Murakhin",
    },
    ...MARKET_ROUTE_META,
}
