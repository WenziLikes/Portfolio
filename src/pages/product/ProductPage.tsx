import React from "react"
import {Link, useLocation} from "react-router-dom"
import styles from "./ProductPage.module.scss"

interface Product {
    name: string
    icon: string
    platform: string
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

export const ProductPage: React.FC<React.PropsWithChildren<{product: Product}>> = ({product, children}) => {
    const path = useLocation().pathname.replace(/\/+$/, "")
    const links = [
        {label: "Overview", href: product.path},
        {label: "Support", href: product.supportUrl},
        {label: "Privacy", href: product.privacyUrl},
        {label: "Terms", href: product.termsUrl},
    ]

    return (
        <div className={styles.page}>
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
        </div>
    )
}

export const ProductActions: React.FC<{product: Product}> = ({product}) => (
    <div className={styles.actionRow}>
        <ProductLink className={styles.primaryAction} href={product.appStoreUrl}>
            Download on the {product.storeName}
        </ProductLink>
        <ProductLink className={styles.secondaryAction} href={product.supportUrl}>Get support</ProductLink>
        <ProductLink className={styles.secondaryAction} href={product.privacyUrl}>Privacy</ProductLink>
    </div>
)

const releaseDate = new Intl.DateTimeFormat("en-US", {dateStyle: "long", timeZone: "UTC"})

export const ProductRelease: React.FC<{product: Product; stack: string}> = ({product, stack}) => (
    <div className={styles.previewMeta}>
        <span>
            {product.storeName} &middot; {product.version} &middot;{" "}
            <time dateTime={product.versionReleaseDate}>
                {releaseDate.format(new Date(product.versionReleaseDate))} (UTC)
            </time>
        </span>
        <span>{stack}</span>
    </div>
)

export const ProductUpdates: React.FC<React.PropsWithChildren<{product: Product}>> = ({product, children}) => (
    <section className={`${styles.documentSection} ${styles.updates}`}>
        <h2>What&rsquo;s new in {product.version}</h2>
        <ul>{children}</ul>
    </section>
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
