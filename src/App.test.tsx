import {describe, expect, test, vi} from "vitest"
import {fireEvent, render, screen, within} from "@testing-library/react"
import App from "./App"
import {RESUME_DOWNLOAD_NAME, RESUME_FILE_URL} from "./constants/resume"

const renderAt = (path: string) => {
    window.history.pushState({}, "", path)
    return render(<App/>)
}

const mockDesktopMatchMedia = () => {
    Object.defineProperty(window, "matchMedia", {
        writable: true,
        value: vi.fn().mockImplementation((query: string) => ({
            matches: false,
            media: query,
            onchange: null,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            addListener: vi.fn(),
            removeListener: vi.fn(),
            dispatchEvent: vi.fn(),
        })),
    })
}

const mockMobileMatchMedia = () => {
    Object.defineProperty(window, "matchMedia", {
        writable: true,
        value: vi.fn().mockImplementation((query: string) => ({
            matches: query.includes("max-width"),
            media: query,
            onchange: null,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            addListener: vi.fn(),
            removeListener: vi.fn(),
            dispatchEvent: vi.fn(),
        })),
    })
}

describe("App routing", () => {
    test("renders path-based portfolio navigation on the home route", () => {
        renderAt("/")

        expect(screen.getAllByText("VM Portfolio").length).toBeGreaterThan(0)
        expect(screen.getByRole("button", {name: "Resume"})).toBeInTheDocument()
        expect(screen.getByRole("button", {name: "Portfolio"})).toBeInTheDocument()
        expect(screen.getByRole("link", {name: "About"})).toHaveAttribute("href", "/about")
        expect(screen.getByRole("link", {name: "Expertise"})).toHaveAttribute("href", "/expertise")
        expect(screen.getByRole("link", {name: "FlipClock Display"})).toHaveAttribute("href", "/flipclock")
        expect(screen.getByRole("link", {name: "VM One"})).toHaveAttribute("href", "/vm-one")
        expect(screen.getByRole("link", {name: /vm north digital product studio/i})).toHaveAttribute("href", "https://vmnorth.com")
        const regionalNav = screen.getByRole("navigation", {name: /regional hiring pages/i})
        expect(within(regionalNav).getByRole("link", {name: /canada/i})).toHaveAttribute("href", "/canada")
        expect(within(regionalNav).getByRole("link", {name: /usa/i})).toHaveAttribute("href", "/usa")
        expect(within(regionalNav).getByRole("link", {name: /europe/i})).toHaveAttribute("href", "/europe")
        expect(screen.queryByText(/hello@viacheslavmurakhin\.com/i)).not.toBeInTheDocument()
        expect(document.querySelectorAll('a[href="mailto:hello@viacheslavmurakhin.com"]').length).toBeGreaterThan(0)
    })

    test.each([
        ["/vm-one", "VM One", "PostgreSQL"],
        ["/flipclock", "FlipClock Display", "Canvas 2D"],
    ])("links %s to the project list and describes the developer’s work", (path, name, technology) => {
        renderAt(path)
        const links = screen.getAllByRole("link", {name: "Back to projects"})
        expect(links).toHaveLength(2)
        links.forEach(link => expect(link).toHaveAttribute("href", "/projects"))
        const notes = screen.getByRole("region", {name: "How I built " + name})
        expect(within(notes).getByText(technology)).toBeInTheDocument()
        expect(document.documentElement).toHaveAttribute("data-product-page")
    })

    test("renders the resume page on /resume", () => {
        renderAt("/resume")

        expect(screen.getByRole("heading", {name: /profile/i})).toBeInTheDocument()
        const vmOneUrl = "https://apps.apple.com/ca/app/vm-one/id6840408615"
        expect(screen.getByRole("link", {name: "VM One Booking Platform"})).toHaveAttribute("href", vmOneUrl)
        expect(screen.getByRole("link", {name: "View on App Store"})).toHaveAttribute("href", vmOneUrl)
        expect(screen.getByRole("link", {name: /back to portfolio/i})).toHaveAttribute("href", "/")
        expect(screen.getByRole("link", {name: /download pdf/i})).toHaveAttribute("href", RESUME_FILE_URL)
        expect(screen.getByRole("link", {name: /download pdf/i})).toHaveAttribute("download", RESUME_DOWNLOAD_NAME)
        expect(screen.getAllByText(/hello@viacheslavmurakhin\.com/i).length).toBeGreaterThan(0)
        expect(document.querySelector('a[href="mailto:hello@viacheslavmurakhin.com"]')).not.toBeNull()
    })

    test("renders the 404 page for unknown routes", () => {
        renderAt("/missing")

        expect(screen.getByRole("heading", {name: /page not found/i})).toBeInTheDocument()
        expect(screen.getByRole("link", {name: /back to portfolio/i})).toHaveAttribute("href", "/")
        expect(screen.getByRole("link", {name: /open resume/i})).toHaveAttribute("href", "/resume")
    })

    test("renders the privacy page on /privacy", () => {
        renderAt("/privacy")

        expect(screen.getByRole("heading", {name: /privacy/i})).toBeInTheDocument()
        expect(screen.getByRole("link", {name: /back to portfolio/i})).toHaveAttribute("href", "/")
        expect(screen.getByRole("link", {name: /copyright/i})).toHaveAttribute("href", "/copyright")
    })

    test.each([
        ["/flipclock", /time, weather, and atmosphere/i],
        ["/flipclock/support", /help with flipclock display/i],
        ["/flipclock/privacy", /privacy policy for flipclock display/i],
        ["/flipclock/terms", /terms of use for flipclock display/i],
    ])("renders the FlipClock product route %s", (path, heading) => {
        renderAt(path)

        expect(screen.getByRole("heading", {name: heading})).toBeInTheDocument()
        expect(screen.getByRole("navigation", {name: /flipclock display/i})).toBeInTheDocument()
    })

    test("exposes a working support mailto link", () => {
        renderAt("/flipclock/support")

        expect(
            screen.getAllByRole("link", {name: "support@vmnorth.com"})
                .every((link) => link.getAttribute("href") === "mailto:support@vmnorth.com")
        ).toBe(true)
        expect(screen.getByRole("link", {name: /email support/i})).toHaveAttribute(
            "href",
            "mailto:support@vmnorth.com?subject=FlipClock%20Display%20Support"
        )
    })

    test("links the FlipClock product page to the Mac App Store", () => {
        renderAt("/flipclock")

        expect(screen.getByRole("link", {name: /download on the mac app store/i})).toHaveAttribute(
            "href",
            "https://apps.apple.com/ca/app/flipclock-display/id6759590290?mt=12"
        )
        expect(screen.getAllByRole("link", {name: /mac app store/i}).length).toBeGreaterThanOrEqual(2)
    })

    test("renders the canada landing page on /canada", () => {
        renderAt("/canada")

        expect(screen.getByRole("heading", {name: /full stack developer for canadian product teams/i})).toBeInTheDocument()
        expect(screen.getByRole("link", {name: /open resume/i})).toHaveAttribute("href", "/resume")
        expect(screen.getByRole("link", {name: /view projects/i})).toHaveAttribute("href", "/projects")
        expect(screen.getByText(/toronto timezone overlap/i)).toBeInTheDocument()
    })

    test("collapses the desktop sidebar into icon mode", () => {
        window.localStorage.clear()
        mockDesktopMatchMedia()

        renderAt("/about")

        const sidebar = document.querySelector(".portfolio-sidebar")
        const collapseButton = document.querySelector('button[title="Collapse sidebar"]')

        expect(sidebar).not.toHaveClass("portfolio-sidebar--compact")
        expect(collapseButton).not.toBeNull()

        fireEvent.click(collapseButton!)

        expect(sidebar).toHaveClass("portfolio-sidebar--compact")
        expect(window.localStorage.getItem("portfolio-sidebar-collapsed")).toBe("true")
        expect(screen.getByRole("link", {name: "About"})).toHaveAttribute("title", "About")
        expect(screen.getByRole("link", {name: "Vm North"})).toHaveAttribute("href", "https://vmnorth.com")
    })

    test("shows theme switching controls inside the mobile menu", () => {
        window.localStorage.clear()
        mockMobileMatchMedia()

        renderAt("/about")

        expect(screen.queryByRole("button", {name: /switch to dark theme/i})).not.toBeInTheDocument()
        expect(screen.queryByRole("button", {name: /switch to light theme/i})).not.toBeInTheDocument()

        fireEvent.click(screen.getByRole("button", {name: /open navigation menu/i}))
        const mobileMenu = document.getElementById("portfolio-mobile-navigation")

        expect(mobileMenu).not.toBeNull()
        expect(within(mobileMenu!).getByText("Theme")).toBeInTheDocument()
        expect(within(mobileMenu!).getByRole("button", {name: /switch to dark theme/i})).toBeInTheDocument()
        expect(within(mobileMenu!).getByRole("button", {name: /switch to light theme/i})).toBeInTheDocument()
        expect(within(mobileMenu!).getByRole("link", {name: /vm north/i})).toHaveAttribute("href", "https://vmnorth.com")
    })
})
