import {readFileSync} from "node:fs"
import {expect, test} from "@playwright/test"

const VM_ONE_STORE_URL = "https://apps.apple.com/ca/app/vm-one/id6840408615"

test.beforeEach(async ({page}) => {
    await page.route("https://vmnorth.com/chat-embed.js", (route) => route.abort())
})

test("home and resume routes render", async ({page}) => {
    await page.goto("/")

    await expect(page.getByLabel("Brand logo")).toContainText("VM Portfolio")

    await page.getByRole("button", {name: "Resume"}).click()

    await expect(page).toHaveURL(/\/resume$/)
    await expect(page.getByRole("heading", {name: /Profile/i})).toBeVisible()
    await expect(page.getByRole("link", {name: "View on App Store", exact: true})).toHaveAttribute("href", VM_ONE_STORE_URL)
    await expect(page.getByRole("link", {name: "Download PDF"})).toHaveAttribute("download", "Viacheslav-Murakhin-Resume.pdf")
})

test("installed web app shares the resume file instead of opening the PDF viewer", async ({page}) => {
    await page.addInitScript(() => {
        const originalMatchMedia = window.matchMedia.bind(window)

        Object.defineProperty(window, "matchMedia", {
            configurable: true,
            value: (query: string) => query === "(display-mode: standalone)"
                ? {
                    matches: true,
                    media: query,
                    onchange: null,
                    addEventListener: () => undefined,
                    addListener: () => undefined,
                    dispatchEvent: () => true,
                    removeEventListener: () => undefined,
                    removeListener: () => undefined,
                } as MediaQueryList
                : originalMatchMedia(query),
        })
        Object.defineProperty(window.navigator, "canShare", {
            configurable: true,
            value: () => true,
        })
        Object.defineProperty(window.navigator, "share", {
            configurable: true,
            value: (data: ShareData) => {
                window.sessionStorage.setItem("shared-resume-name", data.files?.[0]?.name ?? "")
                return Promise.resolve()
            },
        })
    })

    await page.goto("/resume")

    const saveLink = page.getByRole("link", {name: "Save PDF"})
    await expect(saveLink).toBeVisible()
    await saveLink.click()

    await expect(page).toHaveURL(/\/resume$/)
    await expect.poll(() => page.evaluate(() => window.sessionStorage.getItem("shared-resume-name")))
        .toBe("Viacheslav-Murakhin-Resume.pdf")
})

test("deep links and not found routes work", async ({page}) => {
    await page.goto("/about")

    await expect(page).toHaveURL(/\/about$/)
    await expect(page.getByRole("heading", {name: /About Me/i})).toBeVisible()

    await page.goto("/expertise")
    await expect(page).toHaveURL(/\/expertise$/)
    await expect(page.getByRole("heading", {name: /React, TypeScript, and full stack expertise/i})).toBeVisible()

    await page.goto("/home")
    await expect(page).toHaveURL(/\/$/)

    await page.goto("/missing")

    await expect(page.getByRole("heading", {name: /Page not found/i})).toBeVisible()
})

test("legal routes render", async ({page}) => {
    await page.goto("/privacy")

    await expect(page.getByRole("heading", {name: /Privacy/i})).toBeVisible()
    await expect(page.getByRole("link", {name: "Copyright"})).toBeVisible()

    await page.goto("/copyright")

    await expect(page.getByRole("heading", {name: /Copyright/i})).toBeVisible()
})

test("VM One case study shows web and mobile screens without signing in", async ({page}) => {
    await page.goto("/vm-one")
    const declineAnalytics = page.getByRole("button", {name: "Decline"})
    if (await declineAnalytics.isVisible()) {
        await declineAnalytics.click()
    }
    await expect(page.getByRole("heading", {name: "VM One", level: 1})).toBeVisible()
    const navigation = page.getByRole("navigation", {name: "VM One"})
    await expect(navigation.getByRole("link", {name: "Overview"})).toHaveAttribute("aria-current", "page")
    await expect(navigation.getByRole("link", {name: "App Store"})).toHaveAttribute("href", VM_ONE_STORE_URL)
    await expect(navigation.getByRole("link", {name: "Support"})).toHaveAttribute("href", "https://vmnorth.com/vm-one/support")
    await expect(navigation.getByRole("link", {name: "Privacy"})).toHaveAttribute("href", "https://vmnorth.com/vm-one/privacy")
    await expect(navigation.getByRole("link", {name: "Terms"})).toHaveAttribute(
        "href",
        "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
    )
    await expect(page.getByText(/App Store · 0\.1\.83/)).toBeVisible()
    await expect(page.locator("time[datetime='2026-12-28']")).toHaveText("December 28, 2026 (UTC)")
    await expect(page.getByRole("heading", {name: /new in 0\.1\.83/i})).toBeVisible()
    await expect(page.getByRole("link", {name: "Download for iPhone and iPad"})).toHaveAttribute("href", VM_ONE_STORE_URL)
    await expect(page.getByRole("link", {name: /studio sign-in/i})).toHaveAttribute("href", "https://booking.vmnorth.com/login")
    await expect(page.getByText(/I added WebAuthn passkeys/)).toBeVisible()
    await expect(page.getByText(/Tapping an assigned booking alert/)).toBeVisible()
    const returnLinks = page.getByRole("link", {name: /back to projects/i})
    await expect(returnLinks).toHaveCount(2)
    await expect(returnLinks.first()).toHaveAttribute("href", "/projects")

    await expect(page.getByText(/tapping an older booking notification/i)).toBeVisible()
    await expect(page.locator("#studio-alerts")).toContainText("0.1.83 (153)")
    const screens = page.locator("article img")
    await expect(screens).toHaveCount(6)
    await expect(page.locator("#studio-alerts img")).toHaveCount(2)
    for (const screen of await screens.all()) {
        await screen.scrollIntoViewIfNeeded()
        await expect.poll(() => screen.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
        await expect(screen).toBeInViewport({ratio: 0.95})
    }

    await returnLinks.last().click()
    await expect(page.getByRole("heading", {name: "Projects", exact: true})).toBeInViewport()
    await expect(page).toHaveURL(/\/projects$/)
    const storeLink = page.locator('[data-project-card-id="6"]').getByRole("link", {name: /App Store/})
    await expect(storeLink).toHaveAttribute("href", VM_ONE_STORE_URL)
    await expect(storeLink).toHaveAttribute("target", "_blank")
    await page.getByRole("link", {name: "VM One", exact: true}).click()
    await expect(page).toHaveURL(/\/vm-one$/)
})

test("FlipClock Display route exposes the live Mac App Store listing", async ({page}) => {
    await page.goto("/flipclock")

    await expect(page.getByRole("heading", {name: /time, weather, and atmosphere/i})).toBeVisible()
    await expect(page.getByRole("link", {name: /download on the mac app store/i})).toHaveAttribute(
        "href",
        "https://apps.apple.com/ca/app/flipclock-display/id6759590290?mt=12"
    )
    await expect(page.getByRole("link", {name: "View on GitHub"})).toHaveAttribute("href", "https://github.com/WenziLikes/FlipClock")
    const preview = page.getByRole("region", {name: /forecast you can see/i})
    await expect(preview.getByText(/not included in the current Mac App Store release/i)).toBeVisible()
    await preview.getByRole("button", {name: "Snow"}).click()
    await expect(preview.getByRole("img")).toHaveAttribute("alt", /Snow over the lake/)
    await expect(page.getByText(/Apple silicon · macOS 13 or later/i)).toBeVisible()
    await expect(page.getByText(/Mac App Store · 1\.2\.0/i)).toBeVisible()
    await expect(page.locator("time[datetime='2026-11-28']")).toHaveText("November 28, 2026 (UTC)")
})

test("FlipClock 1.4.0 Preview switches every Mac screenshot and full-size link", async ({page}) => {
    await page.goto("/flipclock")
    const gallery = page.locator('[data-clock-preview="1.4.0"]')
    await expect(gallery.getByText("macOS · 1.4.0 Preview")).toBeVisible()
    await expect(gallery.getByText(/Mac App Store · 1\.2\.0/)).toBeVisible()
    const image = gallery.locator("img")
    const items = [
        ["Clock", "flipclock-clock-140-c69c481a.png"],
        ["Schedule", "flipclock-schedule-140-903470e6.png"],
        ["Background · Pro", "flipclock-background-140-ddec4aba.png"],
    ]
    await expect(gallery.getByRole("button")).toHaveCount(items.length)
    for (const [label, file] of [...items, items[0]]) {
        const button = gallery.getByRole("button", {name: label, exact: true})
        await button.click()
        await expect(button).toHaveAttribute("aria-pressed", "true")
        await expect(gallery.locator('[aria-pressed="true"]')).toHaveCount(1)
        await expect(image).toHaveAttribute("alt", "FlipClock Display · macOS · 1.4.0 Preview · " + label)
        const src = await image.evaluate(async (img: HTMLImageElement) => {
            await img.decode()
            return img.currentSrc
        })
        expect(await gallery.locator("a").evaluate((a: HTMLAnchorElement) => a.href)).toBe(src)
        const response = await page.request.get(src)
        expect(response.ok()).toBeTruthy()
        expect((await response.body()).equals(readFileSync("src/assets/img/projects/" + file))).toBe(true)
    }
})

test("product pages return to Projects and restore the portfolio theme", async ({page}) => {
    await page.addInitScript(() => {
        localStorage.setItem("theme", "light")
        localStorage.setItem("vm-analytics-consent", "denied")
        Object.defineProperty(navigator, "language", {value: "ru-RU", configurable: true})
    })
    await page.goto("/projects")
    for (const [route, name] of [["/flipclock", "FlipClock Display"], ["/vm-one", "VM One"]]) {
        await expect(page.getByRole("heading", {name: "Projects", exact: true})).toBeInViewport()
        await page.getByRole("link", {name: "View project — " + name}).click()
        await expect(page).toHaveURL(route)
        await expect(page.locator("html")).toHaveAttribute("data-theme", "dark")
        await expect(page.getByRole("region", {name: "How I built " + name})).toBeVisible()
        const back = page.getByRole("link", {name: "Назад к проектам"})
        await expect(back.first()).toBeInViewport()
        await expect(back.last()).toHaveAttribute("href", "/projects")
        await back.first().click()
        await expect(page).toHaveURL("/projects")
        await expect(page.locator("html")).toHaveAttribute("data-theme", "light")
        expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("light")
    }
    await expect(page.getByRole("heading", {name: "Projects", exact: true})).toBeInViewport()
})

test("regional landing pages render directly", async ({page}) => {
    const regionalPages = [
        {
            heading: /full stack developer for canadian product teams/i,
            path: "/canada",
        },
        {
            heading: /full stack developer for us product teams/i,
            path: "/usa",
        },
        {
            heading: /full stack developer for european product teams/i,
            path: "/europe",
        },
    ]

    for (const regionalPage of regionalPages) {
        await page.goto(regionalPage.path)

        await expect(page.getByRole("heading", {name: regionalPage.heading})).toBeVisible()
        await expect(page.getByRole("link", {name: "View projects"})).toHaveAttribute("href", "/projects")
        await expect(page.getByRole("link", {name: "Open resume"})).toHaveAttribute("href", "/resume")
    }
})

test("mobile header on Home appears only after scroll starts", async ({page}, testInfo) => {
    test.skip(!/^(phone|tablet)-/.test(testInfo.project.name))

    await page.goto("/")

    const menuButton = page.getByRole("button", {name: "Open navigation menu"})
    const content = page.locator("main.content")

    await expect(menuButton).not.toBeInViewport()

    await content.evaluate((element) => {
        element.scrollTo({top: 220, behavior: "auto"})
    })

    await expect(menuButton).toBeInViewport()

    await content.evaluate((element) => {
        element.scrollTo({top: 0, behavior: "auto"})
    })

    await expect(menuButton).not.toBeInViewport()
})

test("mobile menu switches to About and keeps it active", async ({page}, testInfo) => {
    test.skip(!/^(phone|tablet)-/.test(testInfo.project.name))

    await page.goto("/")

    const content = page.locator("main.content")
    const menuButton = page.getByRole("button", {name: "Open navigation menu"})
    const mobileNavigation = page.locator("#portfolio-mobile-navigation")
    const aboutLink = mobileNavigation.locator('a[href="/about"]').first()

    await content.evaluate((element) => {
        element.scrollTo({top: 220, behavior: "auto"})
    })

    await menuButton.click()
    await aboutLink.click()

    await expect(page).toHaveURL(/\/about$/)

    await menuButton.click()
    await expect(aboutLink).toHaveAttribute("aria-current", "location")
})

test("mobile home and projects stay inside the viewport", async ({page}, testInfo) => {
    test.skip(!/^(phone|tablet)-/.test(testInfo.project.name))

    await page.goto("/")

    const content = page.locator("main.content")
    const homeMetrics = await content.evaluate((element) => ({
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
    }))

    const homeHeading = page.getByRole("heading", {name: /Murakhin/i}).first()
    const homeHeadingBox = await homeHeading.boundingBox()
    const homeViewport = page.viewportSize()

    expect(homeHeadingBox).not.toBeNull()
    expect(homeViewport).not.toBeNull()
    expect(homeHeadingBox!.x).toBeGreaterThanOrEqual(0)
    expect(homeHeadingBox!.x + homeHeadingBox!.width).toBeLessThanOrEqual(homeViewport!.width + 1)

    await page.goto("/projects")
    await expect(page.getByRole("heading", {name: /^Projects$/i})).toBeVisible()

    const projectMetrics = await content.evaluate((element) => ({
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
    }))

    expect(projectMetrics.scrollWidth).toBeLessThanOrEqual(projectMetrics.clientWidth + 1)

    const featuredCard = page.locator("[data-project-card-id]").first()
    await expect(featuredCard.getByRole("link", {name: "App Store", exact: true})).toHaveAttribute("href", VM_ONE_STORE_URL)
    const previewFits = await featuredCard.getByRole("img").evaluate((img) => {
        const frame = img.parentElement!.getBoundingClientRect()
        const preview = img.getBoundingClientRect()
        return preview.left >= frame.left - 1 && preview.right <= frame.right + 1
            && preview.top >= frame.top - 1 && preview.bottom <= frame.bottom + 1
    })
    expect(previewFits).toBe(true)
    // Measure all three boxes in one frame so scrolling cannot shift one reading.
    const [featuredMediaBox, featuredContentBox, featuredCardBox] = await featuredCard.evaluate((card) => [
        card.querySelector("[data-project-card-media]")!.getBoundingClientRect().toJSON(),
        card.querySelector("[data-project-card-content]")!.getBoundingClientRect().toJSON(),
        card.getBoundingClientRect().toJSON(),
    ])
    const projectsViewport = page.viewportSize()

    expect(featuredMediaBox).not.toBeNull()
    expect(featuredContentBox).not.toBeNull()
    expect(featuredCardBox).not.toBeNull()
    expect(projectsViewport).not.toBeNull()
    expect(featuredCardBox!.x).toBeGreaterThanOrEqual(0)
    expect(featuredCardBox!.x + featuredCardBox!.width).toBeLessThanOrEqual(projectsViewport!.width + 1)
    expect(featuredContentBox!.y).toBeGreaterThanOrEqual(featuredMediaBox!.y + featuredMediaBox!.height - 24)
    expect(homeMetrics.scrollWidth).toBeLessThanOrEqual(homeMetrics.clientWidth + 1)
})

test("mobile hero keeps primary actions in the first viewport on modern phone widths", async ({page}, testInfo) => {
    test.skip(!/^phone-/.test(testInfo.project.name) || testInfo.project.name === "phone-320")

    await page.goto("/")

    await expect(page.getByRole("button", {name: "Resume"})).toBeInViewport()
    await expect(page.getByRole("button", {name: "Portfolio"})).toBeInViewport()
})

test("phone hero content sits directly on the page without an outer card", async ({page}, testInfo) => {
    test.skip(!/^phone-/.test(testInfo.project.name))

    await page.goto("/")

    const heroContent = page.locator("[data-home-hero-content]")
    await expect(heroContent).toBeVisible()

    const styles = await heroContent.evaluate((element) => {
        const computed = window.getComputedStyle(element)

        return {
            backdropFilter: computed.backdropFilter,
            backgroundColor: computed.backgroundColor,
            backgroundImage: computed.backgroundImage,
            borderTopWidth: computed.borderTopWidth,
            borderRadius: computed.borderRadius,
            boxShadow: computed.boxShadow,
        }
    })

    expect(styles).toEqual({
        backdropFilter: "none",
        backgroundColor: "rgba(0, 0, 0, 0)",
        backgroundImage: "none",
        borderTopWidth: "0px",
        borderRadius: "0px",
        boxShadow: "none",
    })
})

test("desktop sections and footer stay inside the viewport with the sidebar open", async ({page}, testInfo) => {
    test.skip(testInfo.project.name !== "chromium")

    const content = page.locator("main.content")
    const viewport = page.viewportSize()

    expect(viewport).not.toBeNull()

    for (const route of ["/", "/about", "/expertise", "/experience", "/projects"]) {
        await page.goto(route)

        const metrics = await content.evaluate((element) => ({
            clientWidth: element.clientWidth,
            scrollWidth: element.scrollWidth,
        }))

        expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1)
    }

    await page.goto("/")

    const homeHeadingBox = await page.locator("section#home h1").boundingBox()
    expect(homeHeadingBox).not.toBeNull()
    expect(homeHeadingBox!.x).toBeGreaterThanOrEqual(0)
    expect(homeHeadingBox!.x + homeHeadingBox!.width).toBeLessThanOrEqual(viewport!.width + 1)

    await page.goto("/about")

    const aboutTitleBox = await page.getByRole("heading", {name: /About Me/i}).boundingBox()
    expect(aboutTitleBox).not.toBeNull()
    expect(aboutTitleBox!.x).toBeGreaterThanOrEqual(0)
    expect(aboutTitleBox!.x + aboutTitleBox!.width).toBeLessThanOrEqual(viewport!.width + 1)

    await page.goto("/expertise")

    const expertiseTitleBox = await page.getByRole("heading", {name: /React, TypeScript, and full stack expertise/i}).boundingBox()
    expect(expertiseTitleBox).not.toBeNull()
    expect(expertiseTitleBox!.x).toBeGreaterThanOrEqual(0)
    expect(expertiseTitleBox!.x + expertiseTitleBox!.width).toBeLessThanOrEqual(viewport!.width + 1)

    await page.goto("/experience")

    const experienceTitleBox = await page.getByRole("heading", {name: /^Experience$/i}).boundingBox()
    expect(experienceTitleBox).not.toBeNull()
    expect(experienceTitleBox!.x).toBeGreaterThanOrEqual(0)
    expect(experienceTitleBox!.x + experienceTitleBox!.width).toBeLessThanOrEqual(viewport!.width + 1)

    await page.goto("/projects")

    const projectsTitleBox = await page.getByRole("heading", {name: /^Projects$/i}).boundingBox()
    expect(projectsTitleBox).not.toBeNull()
    expect(projectsTitleBox!.x).toBeGreaterThanOrEqual(0)
    expect(projectsTitleBox!.x + projectsTitleBox!.width).toBeLessThanOrEqual(viewport!.width + 1)

    await content.evaluate((element) => {
        element.scrollTo({top: element.scrollHeight, behavior: "auto"})
    })

    const footerBox = await page.locator("footer").boundingBox()
    expect(footerBox).not.toBeNull()
    expect(footerBox!.x).toBeGreaterThanOrEqual(0)
    expect(footerBox!.x + footerBox!.width).toBeLessThanOrEqual(viewport!.width + 1)

    await page.goto("/resume")

    const resumeMetrics = await content.evaluate((element) => ({
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
    }))

    expect(resumeMetrics.scrollWidth).toBeLessThanOrEqual(resumeMetrics.clientWidth + 1)

    const resumeSheetBox = await page.locator("article").first().boundingBox()
    expect(resumeSheetBox).not.toBeNull()
    expect(resumeSheetBox!.x).toBeGreaterThanOrEqual(0)
    expect(resumeSheetBox!.x + resumeSheetBox!.width).toBeLessThanOrEqual(viewport!.width + 1)
})

test("FlipClock mobile preview shows both layouts and identifies simulated sync", async ({page}) => {
    await page.goto("/flipclock")
    const devices = page.locator("#mobile-preview img")
    await expect(devices).toHaveCount(2)
    for (const device of await devices.all()) {
        await device.scrollIntoViewIfNeeded()
        await expect.poll(() => device.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
    }
    await page.goto("/flipclock/support")
    await expect(page.getByRole("link", {name: /simulated sync/i})).toBeVisible()
})

test("FlipClock shows both Pro states for each device and the current movie", async ({page}) => {
    for (const url of ["/flipclock", "/flipclock/support"]) {
        await page.goto(url)
        await expect(page.locator("#pro-preview img")).toHaveCount(5)
        const states = page.locator("#pro-themes img")
        await expect(states).toHaveCount(4)
        const sources = await states.evaluateAll(async nodes => Promise.all(nodes.map(async node => {
            const img = node as HTMLImageElement
            img.loading = "eager"
            await img.decode()
            return img.closest("a")?.href === img.src ? img.src : ""
        })))
        expect(new Set(sources).size).toBe(4)
        expect(sources).not.toContain("")
        if (url === "/flipclock") {
            await expect(page.locator("video")).toHaveAttribute("poster", /flipclock-poster-140/)
            await expect(page.locator("video source")).toHaveAttribute("src", /flipclock-preview-140/)
        }
    }
})

test("VM Life links to the studio's help and legal pages while in preview", async ({page}) => {
    await page.goto("/vm-life")
    const navigation = page.getByRole("navigation", {name: "VM Life"})
    for (const section of ["Support", "Privacy", "Terms"]) {
        await expect(navigation.getByRole("link", {name: section})).toHaveAttribute(
            "href",
            "https://vmnorth.com/vm-life/" + section.toLowerCase()
        )
    }
})
