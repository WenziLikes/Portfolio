import {MARKET_PAGE_PATHS, type MarketAlternateLink} from "./content/marketPages"
import {FLIP_CLOCK_PRODUCT} from "./content/flipClock"
import {PROJECTS_INFO} from "./content/projects"
import {VM_ONE} from "./content/vmOne"
import {
    ABOUT_STACK,
    DEFAULT_SITE_KEYWORDS,
    PROFESSIONAL_LANGUAGE_CODES,
    PROFESSIONAL_LANGUAGE_LABELS,
    PROFILE,
    RESUME_EXPERIENCE,
    ROUTE_META,
    SITE_META,
    SOCIAL_LINKS,
    TARGET_MARKETS,
} from "./content/site"
import {EMAIL_ADDRESS} from "./utils/contact"

type SchemaNode = Record<string, unknown>

export const DEFAULT_ROBOTS = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"
export const NOINDEX_ROBOTS = "noindex,follow"
export const INDEXABLE_ROUTE_PATHS = [
    "/",
    "/about",
    "/expertise",
    "/experience",
    "/projects",
    "/resume",
    VM_ONE.path,
    "/vm-life",
    "/vm-life/support",
    "/flipclock",
    "/flipclock/support",
    ...MARKET_PAGE_PATHS,
] as const
export const NON_INDEXABLE_ROUTE_PATHS = [
    "/privacy",
    "/copyright",
    "/vm-life/privacy",
    "/vm-life/terms",
    "/flipclock/privacy",
    "/flipclock/terms",
] as const
export const PRERENDER_ROUTE_PATHS = [...INDEXABLE_ROUTE_PATHS, ...NON_INDEXABLE_ROUTE_PATHS] as const
export const NOT_FOUND_PATH = "/404"
export const LEGACY_HOME_PATH = "/home"

const normalizeRoutePathname = (pathname: string): string => pathname.length > 1
    ? pathname.replace(/\/+$/, "")
    : pathname

interface ResolvedRouteMeta {
    alternates: ReadonlyArray<{href: string; hrefLang: MarketAlternateLink["hrefLang"]}>
    canonicalUrl: string
    description: string
    keywords: readonly string[]
    ogLocale: string
    ogImageAlt: string
    ogImageHeight: number
    ogImageType: string
    ogImageUrl: string
    ogImageWidth: number
    ogType: "profile" | "website"
    path: string
    robots: string
    title: string
}

interface SitemapRouteConfig {
    lastModified: `${number}-${number}-${number}`
    changefreq: "monthly" | "weekly"
    path: (typeof INDEXABLE_ROUTE_PATHS)[number]
    priority: `${number}.${number}`
}

// Record the date of a meaningful page edit in Toronto. A rebuild alone does not change it.
const SITEMAP_ROUTES: SitemapRouteConfig[] = [
    {changefreq: "weekly", path: "/", lastModified: "2026-12-14", priority: "1.0"},
    {changefreq: "monthly", path: "/about", lastModified: "2026-12-14", priority: "0.8"},
    {changefreq: "monthly", path: "/expertise", lastModified: "2026-12-14", priority: "0.8"},
    {changefreq: "monthly", path: "/experience", lastModified: "2026-12-23", priority: "0.8"},
    {changefreq: "monthly", path: "/projects", lastModified: "2026-12-29", priority: "0.9"},
    {changefreq: "weekly", path: "/resume", lastModified: "2026-12-26", priority: "0.9"},
    {changefreq: "monthly", path: "/vm-life", lastModified: "2026-12-29", priority: "0.8"},
    {changefreq: "monthly", path: "/vm-life/support", lastModified: "2026-12-29", priority: "0.6"},
    {changefreq: "monthly", path: VM_ONE.path, lastModified: "2026-12-28", priority: "0.8"},
    {changefreq: "monthly", path: "/flipclock", lastModified: "2026-12-28", priority: "0.8"},
    {changefreq: "monthly", path: "/flipclock/support", lastModified: "2026-12-27", priority: "0.6"},
    {changefreq: "monthly", path: "/canada", lastModified: "2026-12-14", priority: "0.8"},
    {changefreq: "monthly", path: "/usa", lastModified: "2026-12-14", priority: "0.8"},
    {changefreq: "monthly", path: "/europe", lastModified: "2026-12-14", priority: "0.8"},
]

const WEBSITE_ID = `${SITE_META.url}#website`
const PERSON_ID = `${SITE_META.url}#person`
const ORGANIZATION_ID = `${SITE_META.url}#organization`
const SOCIAL_PROFILE_URLS = SOCIAL_LINKS
    .filter((link): link is (typeof SOCIAL_LINKS)[number] & {href: string} => Boolean(link.external && link.href))
    .map((link) => link.href)
const AUDIENCE_TYPES = ["Recruiters and hiring managers", "Founders, product teams, and startups"] as const
const MARKET_PAGE_PATH_SET = new Set<string>(MARKET_PAGE_PATHS)
const PROGRAMMING_LANGUAGE_LABELS = new Set(["Java", "JavaScript", "TypeScript", "Rust"])

const escapeXml = (value: string): string => value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&apos;")

export const getCanonicalUrl = (path: string): string => `${SITE_META.url}${path}`

const getAbsoluteUrl = (value: string): string => /^https?:\/\//.test(value)
    ? value
    : getCanonicalUrl(value.startsWith("/") ? value : `/${value}`)

const getPrimaryImageObject = (): SchemaNode => ({
    "@type": "ImageObject",
    caption: SITE_META.ogImageAlt,
    height: SITE_META.ogImageHeight,
    url: getCanonicalUrl(SITE_META.ogImagePath),
    width: SITE_META.ogImageWidth,
})

const getAudienceSchemas = (): SchemaNode[] => AUDIENCE_TYPES.map((audienceType) => ({
    "@type": "Audience",
    audienceType,
}))

const getProfessionalContactPoint = (): SchemaNode => ({
    "@type": "ContactPoint",
    areaServed: [...TARGET_MARKETS],
    availableLanguage: [...PROFESSIONAL_LANGUAGE_CODES],
    contactType: "professional inquiries",
    email: EMAIL_ADDRESS,
    telephone: PROFILE.phoneHref.replace(/^tel:/, ""),
    url: getCanonicalUrl("/resume"),
})

const getProjectProgrammingLanguages = (stack: string[]): string[] => {
    const programmingLanguages = stack.filter((item) => PROGRAMMING_LANGUAGE_LABELS.has(item))

    return programmingLanguages.length > 0 ? programmingLanguages : ["TypeScript"]
}

export const getRouteMeta = (pathname: string): ResolvedRouteMeta => {
    const routeMeta = ROUTE_META[normalizeRoutePathname(pathname)] ?? ROUTE_META[NOT_FOUND_PATH]
    const ogImagePath = routeMeta.ogImagePath ?? SITE_META.ogImagePath

    return {
        alternates: routeMeta.alternates?.map((alternate) => ({
            href: getCanonicalUrl(alternate.path),
            hrefLang: alternate.hrefLang,
        })) ?? [],
        canonicalUrl: getCanonicalUrl(routeMeta.path),
        description: routeMeta.description,
        keywords: routeMeta.keywords ?? DEFAULT_SITE_KEYWORDS,
        ogLocale: routeMeta.ogLocale ?? "en_CA",
        ogImageAlt: routeMeta.ogImageAlt ?? SITE_META.ogImageAlt,
        ogImageHeight: routeMeta.ogImageHeight ?? SITE_META.ogImageHeight,
        ogImageType: ogImagePath.endsWith(".webp") ? "image/webp" : ogImagePath.endsWith(".png") ? "image/png" : "image/jpeg",
        ogImageUrl: getAbsoluteUrl(ogImagePath),
        ogImageWidth: routeMeta.ogImageWidth ?? SITE_META.ogImageWidth,
        ogType: routeMeta.ogType ?? "website",
        path: routeMeta.path,
        robots: routeMeta.robots ?? DEFAULT_ROBOTS,
        title: routeMeta.title,
    }
}

const getBreadcrumbSchema = (pathname: string): SchemaNode | null => {
    if (pathname === "/" || pathname === NOT_FOUND_PATH) {
        return null
    }

    const meta = getRouteMeta(pathname)

    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                item: SITE_META.url,
                name: "Portfolio",
                position: 1,
            },
            {
                "@type": "ListItem",
                item: meta.canonicalUrl,
                name: meta.title.replace(/\s+\|\s+Viacheslav Murakhin$/, ""),
                position: 2,
            },
        ],
    }
}

const getOrganizationSchema = (): SchemaNode => ({
    "@context": "https://schema.org",
    "@id": ORGANIZATION_ID,
    "@type": "Organization",
    areaServed: [...TARGET_MARKETS],
    contactPoint: [getProfessionalContactPoint()],
    description: SITE_META.description,
    founder: {
        "@id": PERSON_ID,
    },
    logo: {
        "@type": "ImageObject",
        height: 512,
        url: getCanonicalUrl("/logo512.png"),
        width: 512,
    },
    name: SITE_META.shortName,
    sameAs: SOCIAL_PROFILE_URLS,
    url: SITE_META.url,
})

const getPersonSchema = (): SchemaNode => ({
    "@context": "https://schema.org",
    "@id": PERSON_ID,
    "@type": "Person",
    alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Dnipro National Mining University",
    },
    contactPoint: [getProfessionalContactPoint()],
    description: PROFILE.summary,
    email: EMAIL_ADDRESS,
    familyName: PROFILE.lastName,
    givenName: PROFILE.firstName,
    hasOccupation: {
        "@type": "Occupation",
        name: PROFILE.role,
        occupationalCategory: PROFILE.role,
        skills: [...ABOUT_STACK, "Frontend architecture", "Product engineering", "Responsive web development"],
    },
    image: getPrimaryImageObject(),
    jobTitle: PROFILE.role,
    knowsAbout: [...ABOUT_STACK, "Frontend architecture", "Product engineering", "Responsive web development"],
    knowsLanguage: [...PROFESSIONAL_LANGUAGE_LABELS],
    name: PROFILE.fullName,
    sameAs: SOCIAL_PROFILE_URLS,
    telephone: PROFILE.phoneHref.replace(/^tel:/, ""),
    url: SITE_META.url,
    worksFor: {
        "@id": ORGANIZATION_ID,
    },
})

const getWebsiteSchema = (): SchemaNode => ({
    "@context": "https://schema.org",
    "@id": WEBSITE_ID,
    "@type": "WebSite",
    about: {
        "@id": PERSON_ID,
    },
    author: {
        "@id": PERSON_ID,
    },
    audience: getAudienceSchemas(),
    description: SITE_META.description,
    inLanguage: SITE_META.language,
    keywords: DEFAULT_SITE_KEYWORDS.join(", "),
    name: SITE_META.shortName,
    publisher: {
        "@id": ORGANIZATION_ID,
    },
    url: SITE_META.url,
})

const getWebPageSchema = (pathname: string): SchemaNode => {
    const meta = getRouteMeta(pathname)
    const baseSchema: SchemaNode = {
        "@context": "https://schema.org",
        "@type": pathname === "/" || pathname === "/about" || pathname === "/expertise" || pathname === "/experience" || pathname === "/resume" || MARKET_PAGE_PATH_SET.has(pathname)
            ? "ProfilePage"
            : pathname === "/projects"
                ? "CollectionPage"
                : "WebPage",
        about: {
            "@id": PERSON_ID,
        },
        audience: getAudienceSchemas(),
        description: meta.description,
        inLanguage: SITE_META.language,
        isPartOf: {
            "@id": WEBSITE_ID,
        },
        keywords: meta.keywords.join(", "),
        mainEntity: {
            "@id": PERSON_ID,
        },
        name: meta.title,
        primaryImageOfPage: {
            "@type": "ImageObject",
            caption: meta.ogImageAlt,
            height: meta.ogImageHeight,
            url: meta.ogImageUrl,
            width: meta.ogImageWidth,
        },
        url: meta.canonicalUrl,
    }

    if (pathname === "/projects") {
        baseSchema.mainEntity = {
            "@id": `${meta.canonicalUrl}#projects`,
        }
    }

    if (pathname === FLIP_CLOCK_PRODUCT.productPath || pathname === VM_ONE.path) {
        baseSchema.mainEntity = {
            "@id": `${meta.canonicalUrl}#software`,
        }
    }

    return baseSchema
}

const getProjectsSchema = (): SchemaNode => ({
    "@context": "https://schema.org",
    "@id": `${getCanonicalUrl("/projects")}#projects`,
    "@type": "ItemList",
    about: {
        "@id": PERSON_ID,
    },
    description: "Web, mobile and desktop projects including online booking, ecommerce, CRM and studio management.",
    itemListElement: PROJECTS_INFO.map((project, index) => ({
        "@type": "ListItem",
        item: {
            "@type": "SoftwareSourceCode",
            author: {
                "@id": PERSON_ID,
            },
            codeRepository: project.repositoryUrl ?? project.actions?.find((action) => action.href.includes("github.com"))?.href,
            creator: {
                "@id": PERSON_ID,
            },
            description: project.featuredDescription ?? project.description,
            image: {
                "@type": "ImageObject",
                caption: project.image.alt,
                height: project.image.height,
                url: getAbsoluteUrl(project.image.src),
                width: project.image.width,
            },
            keywords: project.stack.join(", "),
            name: project.title,
            programmingLanguage: getProjectProgrammingLanguages(project.stack),
            url: getAbsoluteUrl(project.productUrl ?? project.actions?.[0]?.href ?? "/projects"),
        },
        position: index + 1,
        url: getAbsoluteUrl(project.productUrl ?? project.actions?.[0]?.href ?? "/projects"),
    })),
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    name: "Featured software projects",
    numberOfItems: PROJECTS_INFO.length,
})

const getAppStoreSchema = (path: string, product: typeof VM_ONE | typeof FLIP_CLOCK_PRODUCT): SchemaNode => {
    const meta = getRouteMeta(path)
    return {
        "@context": "https://schema.org",
        "@id": `${meta.canonicalUrl}#software`,
        "@type": "SoftwareApplication",
        author: {
            "@id": PERSON_ID,
        },
        dateModified: product.versionReleaseDate,
        datePublished: product.releaseDate,
        description: meta.description,
        downloadUrl: product.appStoreUrl,
        identifier: [
            {
                "@type": "PropertyValue",
                name: "Bundle ID",
                value: product.bundleId,
            },
            {
                "@type": "PropertyValue",
                name: `${product.storeName} ID`,
                value: String(product.appStoreId),
            },
        ],
        image: {
            "@type": "ImageObject",
            caption: meta.ogImageAlt,
            height: meta.ogImageHeight,
            url: meta.ogImageUrl,
            width: meta.ogImageWidth,
        },
        installUrl: product.appStoreUrl,
        isAccessibleForFree: true,
        name: product.name,
        offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            price: "0",
            priceCurrency: "CAD",
            url: product.appStoreUrl,
        },
        softwareVersion: product.version,
        url: meta.canonicalUrl,
    }
}

const getFlipClockSchema = (): SchemaNode => {
    return {
        ...getAppStoreSchema(FLIP_CLOCK_PRODUCT.productPath, FLIP_CLOCK_PRODUCT),
        applicationCategory: FLIP_CLOCK_PRODUCT.category,
        applicationSubCategory: "Productivity",
        subjectOf: { "@type": "WebPage", url: FLIP_CLOCK_PRODUCT.repositoryUrl },
        operatingSystem: FLIP_CLOCK_PRODUCT.minimumOsVersion,
    }
}

const getResumeSchema = (): SchemaNode => ({
    "@context": "https://schema.org",
    "@id": `${getCanonicalUrl("/resume")}#experience`,
    "@type": "ItemList",
    about: {
        "@id": PERSON_ID,
    },
    description: "Selected professional experience, shipped projects, and delivery history for Viacheslav Murakhin.",
    itemListElement: RESUME_EXPERIENCE.map((experienceItem, index) => ({
        "@type": "ListItem",
        item: {
            "@type": "Role",
            description: experienceItem.bullets.join(" "),
            roleName: `${experienceItem.title} - ${experienceItem.role}`,
            ...(experienceItem.link ? {url: experienceItem.link.href} : {}),
            startDate: experienceItem.period.split(" - ")[0],
        },
        position: index + 1,
    })),
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    name: "Selected professional experience",
    numberOfItems: RESUME_EXPERIENCE.length,
})

export const getStructuredData = (pathname: string): SchemaNode[] => {
    const normalizedPathname = normalizeRoutePathname(pathname)
    const schemas: SchemaNode[] = [
        getOrganizationSchema(),
        getPersonSchema(),
        getWebsiteSchema(),
        getWebPageSchema(normalizedPathname),
    ]

    const breadcrumbSchema = getBreadcrumbSchema(normalizedPathname)

    if (breadcrumbSchema) {
        schemas.push(breadcrumbSchema)
    }

    if (normalizedPathname === "/projects") {
        schemas.push(getProjectsSchema())
    }

    if (normalizedPathname === VM_ONE.path) {
        schemas.push({
            ...getAppStoreSchema(VM_ONE.path, VM_ONE),
            applicationCategory: "BusinessApplication",
            operatingSystem: [`iOS ${VM_ONE.minimumOsVersion} or later`, `iPadOS ${VM_ONE.minimumOsVersion} or later`],
        })
    }

    if (normalizedPathname === FLIP_CLOCK_PRODUCT.productPath) {
        schemas.push(getFlipClockSchema())
    }

    if (normalizedPathname === "/resume") {
        schemas.push(getResumeSchema())
    }

    return schemas
}

export const getStructuredDataJson = (pathname: string): string => JSON.stringify(getStructuredData(pathname))

export const getSitemapXml = (): string => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_ROUTES.map((route) => `  <url>
    <loc>${escapeXml(getCanonicalUrl(route.path))}</loc>
    <lastmod>${route.lastModified}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`).join("\n")}
</urlset>
`

export const getRobotsTxt = (): string => `User-agent: *
Allow: /
Disallow: ${LEGACY_HOME_PATH}
Disallow: ${NOT_FOUND_PATH}

Sitemap: ${getCanonicalUrl("/sitemap.xml")}
`
