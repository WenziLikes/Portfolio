import React, {useEffect} from "react"
import {useLocation} from "react-router-dom"
import {MAIN_PATHS, getSectionIdFromPath} from "../../constants/navigation"
import {getMainContentElement, scrollToSectionId} from "../../utils/scroll"

const ScrollToSection: React.FC = () => {
    const {pathname} = useLocation()
    const previousPathRef = React.useRef<string | null>(null)
    const isFirstRenderRef = React.useRef(true)

    useEffect(() => {
        const sectionId = getSectionIdFromPath(pathname)

        if (!sectionId) {
            previousPathRef.current = pathname
            isFirstRenderRef.current = false
            return
        }

        const previousPath = previousPathRef.current
        const shouldScroll =
            isFirstRenderRef.current ||
            !previousPath ||
            previousPath === "/resume" ||
            !MAIN_PATHS.has(previousPath)

        previousPathRef.current = pathname
        isFirstRenderRef.current = false

        if (!shouldScroll) {
            return
        }

        // Returning from a product page must not inherit a pending smooth scroll.
        const position = () => {
            const content = sectionId === "projects" ? getMainContentElement() : null
            if (!content) return scrollToSectionId(sectionId, "auto")
            const saved = content.style.scrollBehavior
            content.style.scrollBehavior = "auto"
            try {
                return scrollToSectionId(sectionId, "auto")
            } finally {
                content.style.scrollBehavior = saved
            }
        }
        if (position()) {
            return
        }

        requestAnimationFrame(() => {
            position()
        })
    }, [pathname])

    return null
}

export default ScrollToSection
