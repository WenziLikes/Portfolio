import React from "react"
import {Link, useLocation} from "react-router-dom"
import {getSectionPath} from "../../constants/navigation"
import styles from "./ProductPage.module.scss"
import personal from "./PortfolioDetails.module.scss"

interface Product {
    name: string
    icon: string
    platform: string
    studioUrl?: string
    path: string
    supportUrl: string
    privacyUrl: string
    termsUrl: string
    appStoreUrl: string
    storeName: string
    version: string
    versionReleaseDate: string
}

const ProductLink: React.FC<React.PropsWithChildren<{href: string; className?: string; active?: boolean}>> = ({
    href, className, children, active,
}) => href.startsWith("/")
    ? <Link className={className} to={href} aria-current={active ? "page" : undefined}>{children}</Link>
    : <a className={className} href={href} target="_blank" rel="noreferrer noopener">{children}</a>

const BackToProjects = () => {
    const ru = typeof navigator !== "undefined" && /^ru(-|$)/i.test(navigator.language)
    return (
        <Link to={getSectionPath("projects")} className={personal.back} lang={ru ? "ru" : "en"}>
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
                <path d="M17 10H3m6-6-6 6 6 6" stroke="currentColor" strokeWidth="1.6"
                      strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {ru ? "Назад к проектам" : "Back to projects"}
        </Link>
    )
}

export const ProductPage: React.FC<React.PropsWithChildren<{product: Product}>> = ({product, children}) => {
    const {hash, pathname} = useLocation()
    const path = pathname.replace(/\/+$/, "").toLowerCase()
    const overview = path === product.path
    React.useEffect(() => {
        if (overview && !hash && document.scrollingElement) {
            document.scrollingElement.scrollTop = 0
        }
    }, [overview, path, hash])

    const links = [
        {label: "Overview", href: product.path},
        {label: "Support", href: product.supportUrl},
        {label: "Privacy", href: product.privacyUrl},
        {label: "Terms", href: product.termsUrl},
    ]

    return (
        <div className={overview ? styles.page + " " + personal.overview : styles.page}>
            {overview && <div className={personal.returnRow}><BackToProjects/></div>}
            <header className={styles.header}>
                <Link className={styles.brand} to={product.path} aria-label={`${product.name} home`}>
                    <img className={styles.brandMark} src={product.icon} alt="" width="44" height="44"/>
                    <span>
                        <strong>{product.name}</strong>
                        <small>for {product.platform}</small>
                    </span>
                </Link>
                <nav className={styles.nav} aria-label={product.name}>
                    {links.map(({href, label}) => (
                        <ProductLink
                            key={href}
                            href={href}
                            active={path === href}
                            className={path === href ? styles.navLinkActive : styles.navLink}
                        >
                            {label}
                        </ProductLink>
                    ))}
                    <ProductLink className={styles.storeNavLink} href={product.appStoreUrl}>
                        {product.storeName}
                    </ProductLink>
                </nav>
            </header>
            {children}
            {overview && <div className={personal.endRow}><BackToProjects/></div>}
        </div>
    )
}

export const ProductActions: React.FC<{product: Product}> = ({product}) => (
    <div className={styles.actionRow}>
        <ProductLink className={styles.primaryAction} href={product.appStoreUrl}>
            {product.studioUrl ? "Download for iPhone and iPad" : "Download on the " + product.storeName}
        </ProductLink>
        {product.studioUrl && <ProductLink className={styles.secondaryAction} href={product.studioUrl}>Studio sign-in</ProductLink>}
        <ProductLink className={styles.secondaryAction} href={product.supportUrl}>Support</ProductLink>
        {!product.studioUrl && <ProductLink className={styles.secondaryAction} href={product.privacyUrl}>Privacy</ProductLink>}
    </div>
)

export const ProductLinks: React.FC<React.PropsWithChildren<{product: Product; title: string}>> = ({
    product, title, children,
}) => (
    <section className={styles.linkPanel}>
        <div>
            <p className={styles.eyebrow}>Product information</p>
            <h2>{title}</h2>
        </div>
        <div className={styles.linkPanelActions}>
            <ProductLink href={product.appStoreUrl}>{product.storeName}</ProductLink>
            {children}
            <ProductLink href={product.supportUrl}>Support</ProductLink>
            <ProductLink href={product.privacyUrl}>Privacy Policy</ProductLink>
            <ProductLink href={product.termsUrl}>Terms of Use</ProductLink>
        </div>
    </section>
)
