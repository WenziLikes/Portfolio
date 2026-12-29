import path from "node:path"
import {mkdir} from "node:fs/promises"
import {expect, test, type Browser, type Page} from "@playwright/test"

type Theme = "dark" | "light"

const ASSETS_DIR = process.env.DOCS_SCREENSHOTS_DIR ?? path.join(process.cwd(), "docs", "assets")

const waitForUi = async (page: Page) => {
    await page.waitForLoadState("networkidle")
    await page.addStyleTag({content: "html, body { scroll-behavior: auto !important; }"})
    await page.evaluate(async () => {
        await document.fonts.ready
    })
}

const captureScreenshot = async (page: Page, fileName: string) => {
    const extension = path.extname(fileName).toLowerCase()
    const isJpeg = extension === ".jpg" || extension === ".jpeg"

    await page.screenshot({
        animations: "disabled",
        caret: "hide",
        path: path.join(ASSETS_DIR, fileName),
        ...(isJpeg
            ? {
                quality: 86,
                type: "jpeg" as const,
            }
            : {
                type: "png" as const,
            }),
    })
}

const createPage = async (
    browser: Browser,
    options: {
        hasTouch?: boolean
        isMobile?: boolean
        theme: Theme
        viewport: {height: number; width: number}
    }
) => {
    const context = await browser.newContext({
        colorScheme: options.theme,
        hasTouch: options.hasTouch,
        isMobile: options.isMobile,
        viewport: options.viewport,
    })

    await context.addInitScript((theme: Theme) => {
        try {
            window.localStorage.setItem("theme", theme)
            window.localStorage.setItem("vm-analytics-consent", "denied")
        } catch {
            // Ignore unavailable storage in screenshot contexts.
        }
    }, options.theme)

    const page = await context.newPage()

    await page.route("https://vmnorth.com/chat-embed.js", (route) => route.abort())

    return page
}

test.describe.configure({mode: "serial"})

test("capture all five FlipClock Pro previews on desktop and mobile", async ({browser}) => {
    await mkdir(ASSETS_DIR, {recursive: true})
    const devices = [
        {name: "desktop", width: 1280, mobile: false},
        {name: "mobile", width: 390, mobile: true},
    ]
    const expected = ["mac.webp", "ipad.webp", "iphone.webp", "iphone-lifetime.png", "iphone-landscape.png"]

    for (const {name, width, mobile} of devices) {
        const page = await createPage(browser, {
            theme: "dark",
            hasTouch: mobile,
            isMobile: mobile,
            viewport: {width, height: 1750},
        })
        try {
            await page.goto("/flipclock/support#pro-preview")
            await waitForUi(page)
            const gallery = page.locator("#pro-preview")
            await gallery.scrollIntoViewIfNeeded()
            const images = gallery.locator("a img")
            await expect(images).toHaveCount(expected.length)
            for (const [index, file] of expected.entries()) {
                const image = images.nth(index)
                await expect(image).toBeVisible()
                await expect(image).toHaveAttribute("alt", /\S/)
                const {src, href} = await image.evaluate(async (node: HTMLImageElement) => {
                    await node.decode()
                    return {src: node.currentSrc, href: node.closest("a")?.href}
                })
                expect(new URL(src).pathname.endsWith("flipclock-pro-" + file)).toBe(true)
                expect(href).toBe(src)
            }
            await gallery.screenshot({
                path: path.join(ASSETS_DIR, "flipclock-pro-" + name + ".png"),
                animations: "disabled",
                caret: "hide",
            })
            const themes = page.locator("#pro-themes")
            await expect(themes.locator("img")).toHaveCount(4)
            await themes.locator("img").evaluateAll(nodes => Promise.all(nodes.map(node => {
                const image = node as HTMLImageElement
                image.loading = "eager"
                return image.decode()
            })))
            await themes.screenshot({
                path: path.join(ASSETS_DIR, "flipclock-themes-" + name + ".png"),
                animations: "disabled",
                caret: "hide",
            })
        } finally {
            await page.context().close()
        }
    }
})

test("refresh documentation screenshots", async ({browser}) => {
    await mkdir(ASSETS_DIR, {recursive: true})

    const desktopDarkPage = await createPage(browser, {
        theme: "dark",
        viewport: {height: 800, width: 1280},
    })

    await desktopDarkPage.goto("/home")
    await waitForUi(desktopDarkPage)
    await captureScreenshot(desktopDarkPage, "home-hero-desktop.png")

    await desktopDarkPage.goto("/experience")
    await waitForUi(desktopDarkPage)
    await captureScreenshot(desktopDarkPage, "experience-desktop.jpg")

    await desktopDarkPage.goto("/projects")
    await waitForUi(desktopDarkPage)
    await desktopDarkPage.locator("[data-project-card-id]").first().evaluate((card) => card.scrollIntoView({block: "center"}))
    await captureScreenshot(desktopDarkPage, "projects-section-desktop.png")

    await desktopDarkPage.goto("/vm-one")
    await waitForUi(desktopDarkPage)
    await captureScreenshot(desktopDarkPage, "vm-one-desktop.png")
    await desktopDarkPage.getByRole("heading", {name: /new in 0\.1\.83/i}).evaluate((heading) => heading.closest("section")?.scrollIntoView({block: "center"}))
    await captureScreenshot(desktopDarkPage, "vm-one-updates-desktop.png")
    await desktopDarkPage.locator("#studio-alerts").evaluate((node) => node.scrollIntoView({block: "center"}))
    await desktopDarkPage.locator("#studio-alerts img").evaluateAll((imgs) => Promise.all(imgs.map((img) => (img as HTMLImageElement).decode())))
    await captureScreenshot(desktopDarkPage, "vm-one-alerts-desktop.png")

    await desktopDarkPage.goto("/privacy")
    await waitForUi(desktopDarkPage)
    await captureScreenshot(desktopDarkPage, "privacy-desktop.jpg")

    await desktopDarkPage.goto("/flipclock")
    await waitForUi(desktopDarkPage)
    await captureScreenshot(desktopDarkPage, "flipclock-desktop.png")
    await desktopDarkPage.locator("#weather-preview").evaluate((heading) => heading.closest("section")?.scrollIntoView({block: "center"}))
    await captureScreenshot(desktopDarkPage, "flipclock-preview-desktop.png")
    await desktopDarkPage.locator("#mobile-preview").evaluate((node) => node.scrollIntoView({block: "center"}))
    await desktopDarkPage.locator("#mobile-preview img").evaluateAll((imgs) => Promise.all(imgs.map((img) => (img as HTMLImageElement).decode())))
    await captureScreenshot(desktopDarkPage, "flipclock-devices-desktop.png")

    await desktopDarkPage.goto("/resume")
    await waitForUi(desktopDarkPage)
    await captureScreenshot(desktopDarkPage, "resume-desktop.png")
    await desktopDarkPage.getByText("Built the 1.4.0 preview", {exact: false}).first().evaluate(node => node.scrollIntoView({block: "center"}))
    await captureScreenshot(desktopDarkPage, "resume-flipclock-desktop.png")

    await desktopDarkPage.context().close()

    const desktopLightPage = await createPage(browser, {
        theme: "light",
        viewport: {height: 800, width: 1280},
    })

    await desktopLightPage.goto("/home")
    await waitForUi(desktopLightPage)
    await captureScreenshot(desktopLightPage, "home-hero-light-desktop.jpg")

    await desktopLightPage.goto("/projects")
    await waitForUi(desktopLightPage)
    await desktopLightPage.locator("footer").scrollIntoViewIfNeeded()
    await desktopLightPage.waitForTimeout(250)
    await captureScreenshot(desktopLightPage, "footer-light-desktop.jpg")

    await desktopLightPage.context().close()

    const mobilePage = await createPage(browser, {
        hasTouch: true,
        isMobile: true,
        theme: "dark",
        viewport: {height: 844, width: 390},
    })

    await mobilePage.goto("/home")
    await waitForUi(mobilePage)
    await captureScreenshot(mobilePage, "home-hero-mobile.png")

    await mobilePage.goto("/resume")
    await waitForUi(mobilePage)
    await captureScreenshot(mobilePage, "resume-mobile.png")
    await mobilePage.getByText("Built the 1.4.0 preview", {exact: false}).first().evaluate(node => node.scrollIntoView({block: "center"}))
    await captureScreenshot(mobilePage, "resume-flipclock-mobile.png")

    await mobilePage.goto("/about")
    await waitForUi(mobilePage)
    await mobilePage.getByRole("button", {name: "Open navigation menu"}).click()
    await mobilePage.waitForTimeout(150)
    await captureScreenshot(mobilePage, "mobile-menu-open.jpg")

    await mobilePage.goto("/projects")
    await waitForUi(mobilePage)
    await mobilePage.locator("[data-project-card-id]").first().evaluate((card) => card.scrollIntoView({block: "center"}))
    await captureScreenshot(mobilePage, "projects-mobile.png")

    await mobilePage.goto("/vm-one")
    await waitForUi(mobilePage)
    await captureScreenshot(mobilePage, "vm-one-mobile.png")
    await mobilePage.getByRole("heading", {name: /new in 0\.1\.83/i}).evaluate((heading) => heading.closest("section")?.scrollIntoView({block: "start"}))
    await captureScreenshot(mobilePage, "vm-one-updates-mobile.png")
    await mobilePage.locator("#studio-alerts").evaluate((node) => node.scrollIntoView({block: "center"}))
    await mobilePage.locator("#studio-alerts img").evaluateAll((imgs) => Promise.all(imgs.map((img) => (img as HTMLImageElement).decode())))
    await captureScreenshot(mobilePage, "vm-one-alerts-mobile.png")

    await mobilePage.goto("/flipclock")
    await waitForUi(mobilePage)
    await captureScreenshot(mobilePage, "flipclock-mobile.png")
    await mobilePage.locator("#weather-preview").evaluate((heading) => heading.closest("section")?.scrollIntoView({block: "start"}))
    await captureScreenshot(mobilePage, "flipclock-preview-mobile.png")
    await mobilePage.locator("#mobile-preview").evaluate((node) => node.scrollIntoView({block: "center"}))
    await mobilePage.locator("#mobile-preview img").evaluateAll((imgs) => Promise.all(imgs.map((img) => (img as HTMLImageElement).decode())))
    await captureScreenshot(mobilePage, "flipclock-devices-mobile.png")

    await mobilePage.context().close()
})
