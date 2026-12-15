import React, {useEffect, useRef} from "react"
import {About, Experience, Expertise, Home, Projects} from "../sections"
import {useLocation, useNavigate} from "react-router-dom"
import {getSectionIdFromPath, getSectionPath} from "../constants/navigation"
import {MAIN_SECTIONS, type MainSectionId} from "../content/site"
import {getMainContentElement} from "../utils/scroll"

interface MainContentProps {
    theme: "dark" | "light"
}

const ROUTE_SYNC_SETTLE_MS = 350

const renderSectionContent = (sectionId: MainSectionId, theme: "dark" | "light") => {
    switch (sectionId) {
        case "home":
            return <Home theme={theme}/>
        case "about":
            return <About/>
        case "expertise":
            return <Expertise/>
        case "experience":
            return <Experience/>
        case "projects":
            return <Projects/>
        default:
            return null
    }
}

const MainContent: React.FC<MainContentProps> = ({theme}) => {
    const navigate = useNavigate()
    const location = useLocation()
    const sections = useRef<(HTMLElement | null)[]>([])

    useEffect(() => {
        const contentRoot = getMainContentElement()
        let observer: IntersectionObserver
        let routeUpdate: number | undefined

        const observeSections = () => {
            observer?.disconnect()
            window.clearTimeout(routeUpdate)
            // Long project lists can never reach a fixed percentage of their own height.
            const height = contentRoot?.clientHeight ?? window.innerHeight
            const inset = Math.max(0, Math.floor(height / 2) - 1)
            observer = new IntersectionObserver((entries) => {
                const visibleSection = entries.find((entry) => entry.isIntersecting)

                if (!visibleSection) {
                    return
                }

                const nextSectionId = visibleSection.target.id as MainSectionId
                window.clearTimeout(routeUpdate)
                if (getSectionIdFromPath(location.pathname) !== nextSectionId) {
                    routeUpdate = window.setTimeout(() => {
                        navigate(getSectionPath(nextSectionId), {replace: true})
                    }, ROUTE_SYNC_SETTLE_MS)
                }
            }, {
                root: contentRoot,
                rootMargin: `-${inset}px 0px`,
            })

            sections.current.forEach((section) => {
                if (section) {
                    observer.observe(section)
                }
            })
        }

        observeSections()
        window.addEventListener("resize", observeSections)

        return () => {
            window.clearTimeout(routeUpdate)
            window.removeEventListener("resize", observeSections)
            observer.disconnect()
        }
    }, [location.pathname, navigate])

    return (
        <>
            {MAIN_SECTIONS.map((section, index) => (
                <section key={section.id} id={section.id} ref={(el) => (sections.current[index] = el)}>
                    {renderSectionContent(section.id, theme)}
                </section>
            ))}
        </>
    )
}

export default MainContent
