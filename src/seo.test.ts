import {describe, expect, test} from "vitest"
import {FLIP_CLOCK_PRODUCT} from "./content/flipClock"
import {getRouteMeta, getSitemapXml, getStructuredData} from "./seo"

const findSchemaByType = (schemas: Record<string, unknown>[], type: string) => schemas.find((schema) => schema["@type"] === type)

describe("seo configuration", () => {
    test("returns route keywords and international market copy for resume", () => {
        const meta = getRouteMeta("/resume")

        expect(meta.description).toContain("Canada, the United States, and Europe")
        expect(meta.keywords).toEqual(expect.arrayContaining(["full stack developer resume", "Europe"]))
    })

    test("includes international hiring signals in structured data", () => {
        const schemas = getStructuredData("/")
        const organization = findSchemaByType(schemas, "Organization")
        const person = findSchemaByType(schemas, "Person")

        expect(organization).toEqual(expect.objectContaining({
            areaServed: expect.arrayContaining(["Canada", "United States", "Europe"]),
        }))
        expect(organization).toEqual(expect.objectContaining({
            contactPoint: expect.arrayContaining([
                expect.objectContaining({
                    availableLanguage: expect.arrayContaining(["en", "pl", "ru", "uk"]),
                    contactType: "professional inquiries",
                }),
            ]),
        }))

        expect(person).toEqual(expect.objectContaining({
            hasOccupation: expect.objectContaining({
                name: "Full Stack Developer",
            }),
            knowsLanguage: expect.arrayContaining(["English", "Polish", "Russian", "Ukrainian"]),
        }))
    })

    test("returns hreflang alternates for regional landing pages", () => {
        const meta = getRouteMeta("/canada")

        expect(meta.alternates).toEqual(expect.arrayContaining([
            expect.objectContaining({hrefLang: "en-CA", href: "https://viacheslavmurakhin.com/canada"}),
            expect.objectContaining({hrefLang: "en-US", href: "https://viacheslavmurakhin.com/usa"}),
            expect.objectContaining({hrefLang: "en", href: "https://viacheslavmurakhin.com/europe"}),
            expect.objectContaining({hrefLang: "x-default", href: "https://viacheslavmurakhin.com/"}),
        ]))
    })

    test("renders sitemap with public portfolio routes only", () => {
        const xml = getSitemapXml()
        const pages = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g))
        expect(pages).toHaveLength(12)
        const dates = new Map(pages.map(([, url, date]) => [new URL(url).pathname, date]))
        expect(dates.size).toBe(12)
        for (const date of dates.values()) {
            expect(new Date(date).toISOString().slice(0, 10)).toBe(date)
        }
        expect(new Set(dates.values()).size).toBeGreaterThan(1)
        expect(dates.get("/vm-one")).toBe("2026-12-26")
        expect(dates.get("/experience")).toBe("2026-12-23")

        expect(xml).toContain("<loc>https://viacheslavmurakhin.com/</loc>")
        expect(xml).toContain("<loc>https://viacheslavmurakhin.com/resume</loc>")
        expect(xml).toContain("<loc>https://viacheslavmurakhin.com/canada</loc>")
        expect(xml).toContain("<loc>https://viacheslavmurakhin.com/usa</loc>")
        expect(xml).toContain("<loc>https://viacheslavmurakhin.com/europe</loc>")
        expect(xml).toContain("<loc>https://viacheslavmurakhin.com/vm-one</loc>")
        expect(xml).toContain("<loc>https://viacheslavmurakhin.com/flipclock</loc>")
        expect(xml).toContain("<loc>https://viacheslavmurakhin.com/flipclock/support</loc>")
        expect(xml).not.toContain("/privacy")
        expect(xml).not.toContain("/copyright")
    })

    test("keeps the VM One case study canonical and links downloads to the App Store", () => {
        const meta = getRouteMeta("/vm-one")
        const projects = findSchemaByType(getStructuredData("/projects"), "ItemList")
        const schemas = getStructuredData("/vm-one")
        const appStoreUrl = "https://apps.apple.com/ca/app/vm-one/id6840408615"

        expect(meta.canonicalUrl).toBe("https://viacheslavmurakhin.com/vm-one")
        expect(meta.ogImageAlt).toContain("VM One")
        expect(meta.ogImageType).toBe("image/webp")
        expect(findSchemaByType(schemas, "WebPage")?.mainEntity).toEqual({"@id": `${meta.canonicalUrl}#software`})
        expect(findSchemaByType(schemas, "SoftwareApplication")).toMatchObject({
            name: "VM One",
            dateModified: "2026-12-24",
            datePublished: "2026-12-05",
            softwareVersion: "0.1.82",
            operatingSystem: ["iOS 16.4 or later", "iPadOS 16.4 or later"],
            identifier: [
                expect.objectContaining({name: "Bundle ID", value: "com.vmurakhin.vmone"}),
                expect.objectContaining({name: "App Store ID", value: "6840408615"}),
            ],
            downloadUrl: appStoreUrl,
            installUrl: appStoreUrl,
            url: meta.canonicalUrl,
        })
        expect(projects?.itemListElement).toEqual(expect.arrayContaining([
            expect.objectContaining({
                item: expect.objectContaining({name: "VM One", url: appStoreUrl}),
                url: appStoreUrl,
            }),
        ]))
    })

    test("returns product-specific metadata for FlipClock legal routes", () => {
        const privacyMeta = getRouteMeta("/flipclock/privacy")
        const termsMeta = getRouteMeta("/flipclock/terms")

        expect(privacyMeta.title).toBe("Privacy Policy | FlipClock Display")
        expect(privacyMeta.description).toContain("location")
        expect(privacyMeta.robots).toBe("noindex,follow")
        expect(termsMeta.title).toBe("Terms of Use | FlipClock Display")
    })

    test("exposes FlipClock Display as a published Mac App Store application", () => {
        const meta = getRouteMeta("/flipclock")
        const schemas = getStructuredData("/flipclock")
        const application = findSchemaByType(schemas, "SoftwareApplication")
        const webPage = findSchemaByType(schemas, "WebPage")

        expect(meta.title).toContain("Mac App Store")
        expect(meta.ogImageAlt).toContain("FlipClock Display")
        expect(application).toEqual(expect.objectContaining({
            applicationCategory: "Utilities",
            downloadUrl: "https://apps.apple.com/ca/app/flipclock-display/id6759590290?mt=12",
            isAccessibleForFree: true,
            name: "FlipClock Display",
            operatingSystem: "macOS 13.0 or later",
            softwareVersion: "1.2.0",
            dateModified: "2026-11-28",
            datePublished: "2026-08-10",
        }))
        expect(webPage).toEqual(expect.objectContaining({
            mainEntity: {"@id": "https://viacheslavmurakhin.com/flipclock#software"},
            primaryImageOfPage: expect.objectContaining({
                caption: "FlipClock Display fullscreen clock preview",
            }),
        }))
        expect(FLIP_CLOCK_PRODUCT).toEqual(expect.objectContaining({
            releaseDate: "2026-08-10",
            version: "1.2.0",
            versionReleaseDate: "2026-11-28",
        }))
    })

    test("normalizes Cloudflare trailing slashes for route metadata", () => {
        const privacyMeta = getRouteMeta("/flipclock/privacy/")
        const schemas = getStructuredData("/flipclock/privacy/")
        const webPage = findSchemaByType(schemas, "WebPage")

        expect(privacyMeta.title).toBe("Privacy Policy | FlipClock Display")
        expect(privacyMeta.canonicalUrl).toBe("https://viacheslavmurakhin.com/flipclock/privacy")
        expect(webPage).toEqual(expect.objectContaining({
            name: "Privacy Policy | FlipClock Display",
            url: "https://viacheslavmurakhin.com/flipclock/privacy",
        }))
    })
})
