import {useState, type ReactNode} from "react"
import {Link} from "react-router-dom"
import {FLIP_CLOCK_PRODUCT as clock, VM_ONE_PRODUCT as vm} from "./catalog"
import {DEVICE_GUIDE, FLIPCLOCK_PRODUCT, MAC_PREVIEW, type SiteLocale} from "./clockCopy"
import * as images from "./media"
import {labels} from "./storyCopy"
import s from "../pages/product/ProductPage.module.scss"
import v from "../pages/vmOne/VmOnePage.module.scss"

type Props = {
    kind: "flipclock" | "vm-one"
    locale: SiteLocale
    actions: ReactNode
    syncUrl?: string
    portfolio?: boolean
    extra?: ReactNode
}

function Photo({src, alt, eager = false, wide = false}: {
    src: string; alt: string; eager?: boolean; wide?: boolean
}) {
    return <a href={src} target="_blank" rel="noreferrer">
        <img src={src} loading={eager ? "eager" : "lazy"} alt={alt}
            width={wide ? 1440 : 600} height={wide ? 1000 : 1304}/>
    </a>
}

export function ThemeComparison({locale}: {locale: SiteLocale}) {
    const p = MAC_PREVIEW[locale]
    const devices = [
        ["iPhone", images.imgPhoneFree, images.imgPhoneActive, 864, 1878],
        ["iPad", images.imgPadFree, images.imgPadActive, 1320, 1760],
    ] as const
    return <section className={s.mobilePreview} id="pro-themes">
        <h2>{p.badgeTitle}</h2>
        <p>{p.badgeHelp}</p>
        <div className={s.themePairs}>
            {devices.map(([device, free, active, width, height]) =>
                <div key={device} className={s.themePair}>
                    {[free, active].map((src, i) => {
                        const label = device + " · " + (i ? p.activeThemes : p.freeThemes)
                        return <figure key={src}>
                            <a href={src} target="_blank" rel="noreferrer">
                                <img src={src} alt={label} width={width} height={height} loading="lazy"/>
                            </a>
                            <figcaption>{label}</figcaption>
                        </figure>
                    })}
                </div>)}
        </div>
    </section>
}

export function ProGallery({locale, className}: {locale: SiteLocale; className: string}) {
    const p = MAC_PREVIEW[locale]
    const entries = [
        [images.imgProMac, "FlipClock Pro · Mac", 1440, 1000],
        [images.imgProIpad, "FlipClock Pro · iPad", 2388, 1668],
        [images.imgProIphone, p.proYear, 786, 1704],
        [images.imgProIphoneLifetime, p.proLifetime, 786, 1704],
        [images.imgProIphoneLandscape, p.proLandscape, 1334, 750],
    ] as const
    return <div className={className}>
        {entries.map(([src, alt, width, height]) => <a key={src} href={src} target="_blank" rel="noreferrer">
            <img src={src} width={width} height={height} loading="lazy" alt={alt}/>
        </a>)}
    </div>
}

function ClockPreview({locale}: {locale: SiteLocale}) {
    const c = FLIPCLOCK_PRODUCT[locale]
    const [index, select] = useState(0)
    const src = [images.clock, images.imgSchedule140, images.imgBackground140][index]
    return <>
        <div className={s.galleryLabel}>{c.galleryLabel}</div>
        <a href={src} target="_blank" rel="noreferrer">
            <img src={src} width="1200" height="750" alt={clock.name + " · " + c.galleryLabel + " · " + c.demos[index]}/>
        </a>
        <div className={s.selectors} role="group" aria-label={c.looks}>
            {c.demos.map((title, i) => <button key={title} type="button" aria-pressed={i === index}
                onClick={() => select(i)}>{title}</button>)}
        </div>
    </>
}

function ClockDetail({locale, syncUrl}: {locale: SiteLocale; syncUrl: string}) {
    const c = FLIPCLOCK_PRODUCT[locale]
    const p = MAC_PREVIEW[locale]
    const guide = DEVICE_GUIDE[locale]
    const [index, select] = useState(0)
    const image = [images.imgRain, images.imgDusk, images.imgSnow][index]
    const alt = locale === "en-us" ? ["Rain over the lake in Banff", "Sunset over the mountains", "Snow over the lake"][index] : c.scenes[index]
    return <>
        <section className={s.mobilePreview} aria-labelledby="plans">
            <h2 id="plans">{c.compare}</h2>
            <p><strong>{c.free}</strong> · {c.freeBody}</p>
            <p><strong>Pro</strong> · {c.proBody}</p>
            <p>{c.purchase}</p>
            <details className={s.film}>
                <summary>{c.watch}</summary>
                <video controls playsInline preload="none" poster={images.imgPoster} width="1280" height="720" aria-label={c.watch}>
                    <source type="video/mp4" src={images.imgPreview}/>
                </video>
            </details>
        </section>
        <section className={s.weatherPreview} aria-labelledby="weather-preview">
            <div>
                <p className={s.eyebrow}>{c.previewLabel}</p>
                <h2 id="weather-preview">{locale === "en-us" ? "A forecast you can see across the room" : c.previewTitle}</h2>
                <p>{c.previewText}</p>
                <small>{locale === "en-us" ? "Demo data. This view is not included in the current Mac App Store release." : c.previewNote}</small>
            </div>
            <figure>
                <a href={image} target="_blank" rel="noreferrer">
                    <img loading="lazy" width="1280" height="720" src={image} alt={alt}/>
                </a>
                <figcaption>
                    <div role="group" aria-label={c.previewTitle}>
                        {c.scenes.map((item, i) => <button key={item} type="button" aria-pressed={index === i}
                            onClick={() => select(i)}>{item}</button>)}
                    </div>
                    <small>{c.credit}</small>
                </figcaption>
            </figure>
        </section>
        <section id="sharing" className={s.mobilePreview}>
            <h2>{p.title}</h2>
            <p>{p.intro}</p>
            <Link className={s.secondaryAction} to={syncUrl}>{p.setup} →</Link>
        </section>
        <section id="mobile-preview" className={s.mobilePreview}>
            <h2>{p.phoneTitle}</h2>
            <p>{p.mobile}</p>
            <div className={s.devicePair}>
                <figure><Photo src={images.imgIphone} alt={guide.clock}/><figcaption>iPhone · {guide.clock}</figcaption></figure>
                <figure className={s.tablet}>
                    <a href={images.imgIpad} target="_blank" rel="noreferrer">
                        <img src={images.imgIpad} alt={guide.portrait} loading="lazy" width="1200" height="1600"/>
                    </a>
                    <figcaption>iPad · {guide.portrait}</figcaption>
                </figure>
            </div>
            <p>{guide.capture}</p>
        </section>
        <section id="pro-preview" className={s.mobilePreview}>
            <h2>{p.proGallery}</h2>
            <p>{p.planHelp}</p>
            <ProGallery locale={locale} className={s.proScreens}/>
            <p>{p.planNote}</p>
        </section>
        <ThemeComparison locale={locale}/>
    </>
}

function StudioDetail({locale, portfolio, extra}: Pick<Props, "locale" | "portfolio" | "extra">) {
    const t = labels[locale]
    return <section className={v.web}>
        <p className={s.eyebrow}>{portfolio ? "Full Stack Developer · 2026" : vm.name}</p>
        <h2>{t.web}</h2>
        <p>{portfolio ? "I built the booking platform for web, iOS and Android and published VM One for iPhone and iPad." : t.webText}</p>
        {portfolio && <p>{vm.stack.join(" · ")}</p>}
        <div className={v.screens}>
            <a href={images.img1440} target="_blank" rel="noreferrer">
                <img src={images.img1440} srcSet={images.img720+" 720w, "+images.img1440+" 1440w"}
                    sizes="(max-width: 900px) 96vw, 580px" width="1440" height="1000" loading="lazy" alt={t.shots[2]}/>
            </a>
            <Photo src={images.imgCalendar} alt={t.shots[3]} wide/>
        </div>
        <h3>{t.repeat}</h3><p>{t.repeatText}</p>
        <h3>{t.conflicts}</h3>
        <p>{portfolio ? "I use a PostgreSQL transaction to lock the studio record and recheck availability before saving each booking. A concurrency test verifies that only one request gets the last spot." : t.conflictText}</p>
        <section id="studio-alerts" aria-labelledby="studio-alerts-title">
            <h3 id="studio-alerts-title">{t.alerts}</h3>
            <p>{portfolio && "I added WebAuthn passkeys to the studio workspace. "}{t.keys}</p>
            <p>{t.alertText}</p>
            <div className={s.devicePair}>
                {[images.imgPasskey, images.imgAlert].map((src, i) =>
                    <figure key={src}><Photo src={src} alt={t.shots[i+4]}/><figcaption>{t.shots[i+4]}</figcaption></figure>)}
            </div>
            <p>{vm.name} {vm.simulatorCapture} · {t.note}</p>
        </section>
        {extra}
    </section>
}

export function ProductStory({kind, locale, actions, portfolio, extra, syncUrl = "/flipclock/support"}: Props) {
    const t = labels[locale]
    const c = FLIPCLOCK_PRODUCT[locale]
    const isClock = kind === "flipclock"
    const product = isClock ? clock : vm
    const features = isClock ? t.features : t.tools
    const updates = isClock ? t.changes : t.updates
    const trust = isClock
        ? [locale === "en-us" ? "Apple silicon · macOS " + clock.macOS + " or later" : c.compatibility, ...t.trust]
        : ["iOS / iPadOS " + vm.minimumOsVersion + " " + t.os, t.free, t.fields]
    const date = new Intl.DateTimeFormat(locale, {dateStyle: "long", timeZone: "UTC"})
    return <article data-product={kind} data-version={product.version}>
        <section className={s.hero}>
            <div>
                <p className={s.eyebrow}>{isClock ? t.clock : t.one}</p>
                <h1>{isClock ? t.headline : vm.name}</h1>
                <p className={s.heroLead}>{isClock ? c.lead : t.lead}</p>
                {actions}
                <ul className={s.trustList}>{trust.map(line => <li key={line}>{line}</li>)}</ul>
            </div>
            <div className={s.previewCard} data-clock-preview={isClock ? clock.preview.macVersion : undefined}>
                {isClock ? <ClockPreview locale={locale}/> :
                    <div className={v.phones}>
                        <Photo src={images.imgBooking} alt={t.shots[0]} eager/>
                        <Photo src={images.imgDashboard} alt={t.shots[1]} eager/>
                    </div>}
                <div className={s.previewMeta}>
                    <span>{product.storeName} · {product.version} · <time dateTime={product.versionReleaseDate}>
                        {date.format(new Date(product.versionReleaseDate))} (UTC)
                    </time></span>
                    <span>{portfolio ? isClock ? "React · TypeScript · Rust · Tauri" : "React Native · Expo · TypeScript"
                        : isClock ? "macOS" : "iPhone · iPad"}</span>
                </div>
            </div>
        </section>
        <section className={s.featureGrid} aria-label={product.name}>
            {features.map(([name, text], i) => <article key={name}>
                <span>0{i+1}</span><h2>{name}</h2><p>{text}</p>
            </article>)}
        </section>
        <section className={s.documentSection + " " + s.updates}>
            <h2>{t.news} {product.version}</h2>
            <ul>{updates.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        {isClock ? <ClockDetail locale={locale} syncUrl={syncUrl}/> :
            <StudioDetail locale={locale} portfolio={portfolio} extra={extra}/>}
    </article>
}
