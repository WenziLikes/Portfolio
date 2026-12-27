import proMac from "../../assets/img/projects/flipclock-pro-mac.webp"
import proiPad from "../../assets/img/projects/flipclock-pro-ipad.webp"
import proiPhone from "../../assets/img/projects/flipclock-pro-iphone.webp"
import proLifetime from "../../assets/img/projects/flipclock-pro-iphone-lifetime.png"
import proLandscape from "../../assets/img/projects/flipclock-pro-iphone-landscape.png"
import phoneShot from "../../assets/img/projects/flipclock-iphone.webp"
import tabletShot from "../../assets/img/projects/flipclock-ipad.webp"
import React from "react"
import {Link} from "react-router-dom"

import flipClockPreview from "../../assets/img/projects/flip-clock-1200.png"
import syncPreview from "../../assets/img/projects/flipclock-sync.jpg"
import rain from "../../assets/img/projects/flipclock-rain.jpg"
import dusk from "../../assets/img/projects/flipclock-dusk.jpg"
import snow from "../../assets/img/projects/flipclock-snow.jpg"
import flipClockIcon from "../../assets/img/projects/flipclock-icon.png"
import {FLIP_CLOCK_PRODUCT} from "../../content/flipClock"
import {ProductActions, ProductLinks, ProductPage, ProductRelease, ProductUpdates} from "../product/ProductPage"
import styles from "../product/ProductPage.module.scss"

const PRODUCT_PATH = FLIP_CLOCK_PRODUCT.productPath
const SUPPORT_EMAIL = "support@vmnorth.com"
const PRIVACY_EMAIL = "privacy@vmnorth.com"
const LEGAL_EMAIL = "legal@vmnorth.com"
const LAST_UPDATED = "November 22, 2026"

const product = {
    ...FLIP_CLOCK_PRODUCT,
    icon: flipClockIcon,
    path: PRODUCT_PATH,
    platform: "macOS",
    supportUrl: `${PRODUCT_PATH}/support`,
    privacyUrl: `${PRODUCT_PATH}/privacy`,
    termsUrl: `${PRODUCT_PATH}/terms`,
}

const DocumentHeader: React.FC<{
    eyebrow: string
    lead: string
    title: string
}> = ({eyebrow, lead, title}) => (
    <header className={styles.documentHeader}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        <p className={styles.documentLead}>{lead}</p>
    </header>
)

const MailButton: React.FC<{email: string; label: string; subject: string}> = ({email, label, subject}) => (
    <a
        className={styles.primaryAction}
        href={`mailto:${email}?subject=${encodeURIComponent(subject)}`}
    >
        {label}
    </a>
)

const scenes = [
    {name: "Rain", image: rain, alt: "Rain falling over the lake in Banff with current conditions and a small flip clock"},
    {name: "Sunset", image: dusk, alt: "Evening sunlight over the mountains behind the forecast panel"},
    {name: "Snow", image: snow, alt: "Snow over the lake and a forecast panel showing the chance of snow"},
]

const WeatherPreview: React.FC = () => {
    const [scene, setScene] = React.useState(scenes[0])
    return (
        <section className={styles.weatherPreview} aria-labelledby="weather-preview">
            <div>
                <p className={styles.eyebrow}>Mac 1.4 preview · Pro weather</p>
                <h2 id="weather-preview">A forecast you can see across the room</h2>
                <p>I used sunrise and sunset times to light a scene in Banff.
                    Rainfall changes the density of the drops. Wind and gusts change their angle.</p>
                <p>Move or resize the panel to see current conditions, hourly forecasts or the next five days.
                    Optional sounds follow rain, wind and thunder.</p>
                <p>In 1.4, the redesigned Settings window lets you collapse the sidebar, adjust the glass tint and preview the clock or weather. Free iCloud Keychain sync shares 11 display preferences. The Mac App Store currently offers 1.2.0.</p>
                <p><Link to="/flipclock/support">Set up sync in 1.4 →</Link></p>
                <small>Demo data. This view is not included in the current Mac App Store release.</small>
            </div>
            <figure>
                <a href={scene.image} target="_blank" rel="noreferrer">
                    <img loading="lazy" width="1280" height="720" src={scene.image} alt={scene.alt}/>
                </a>
                <figcaption>
                    <div role="group" aria-label="Weather preview">
                        {scenes.map(item => (
                            <button key={item.name} type="button" aria-pressed={scene === item}
                                    onClick={() => setScene(item)}>{item.name}</button>
                        ))}
                    </div>
                    <small>Photo by Cam Adams · CC0</small>
                </figcaption>
            </figure>
        </section>
    )
}

export const FlipClockLandingPage: React.FC = () => (
    <ProductPage product={product}>
        <section className={styles.hero}>
            <div>
                <p className={styles.eyebrow}>A focused display for your Mac</p>
                <h1>Time, weather, and atmosphere—without the noise.</h1>
                <p className={styles.heroLead}>
                    Set a schedule for your fullscreen clock. It waits during calls, screen sharing and media playback.
                    Pro adds local weather, custom backgrounds and a choice of display.
                </p>

                <ProductActions product={product}/>

                <ul className={styles.trustList}>
                    <li>Apple silicon · macOS 13 or later</li>
                    <li>No account required</li>
                    <li>No advertising</li>
                    <li>No analytics or user tracking in the app</li>
                </ul>
            </div>

            <div className={styles.previewCard}>
                <img
                    src={flipClockPreview}
                    alt="FlipClock Display fullscreen clock preview"
                    width="1200"
                    height="750"
                />
                <ProductRelease product={product} stack="React &middot; TypeScript &middot; Rust &middot; Tauri"/>
            </div>
        </section>

        <section className={styles.featureGrid} aria-label="FlipClock Display highlights">
            <article>
                <span>01</span>
                <h2>Quiet by design</h2>
                <p>The core clock renders locally and works without a network connection.</p>
            </article>
            <article>
                <span>02</span>
                <h2>Weather is optional</h2>
                <p>Location and weather requests run only after you enable them in settings.</p>
            </article>
            <article>
                <span>03</span>
                <h2>Built for real displays</h2>
                <p>Choose themes, layout scale, idle timing, night dimming, and display routing.</p>
            </article>
        </section>

        <ProductUpdates product={product}>
            <li>Schedule automatic launch by day and time, including overnight schedules and an option to require an external display.</li>
            <li>Smart exclusions pause automatic launch during detected media playback, calls, screen sharing, and fullscreen apps.</li>
            <li>OLED protection adds pixel shifting and a pure black option.</li>
            <li>With Pro, use a gradient, a local photo, or your Mac wallpaper as the clock background.</li>
        </ProductUpdates>

        <WeatherPreview/>

        <section id="mobile-preview" className={styles.mobilePreview}>
            <h2>iPhone and iPad · Preview</h2>
            <p>Version 1.1.0 for iOS and iPadOS 18 or later is in preview. On iPad, resize the window to move settings beside or below the clock. Add a Home Screen widget on iPad or use StandBy on iPhone.</p>
            <div className={styles.devicePair}>
                <figure>
                    <a href={phoneShot}><img loading="lazy" src={phoneShot} width="1320" height="2868" alt="Clock appearance controls below the iPhone clock"/></a>
                    <figcaption>iPhone · Clock settings</figcaption>
                </figure>
                <figure className={styles.tablet}>
                    <a href={tabletShot}><img loading="lazy" src={tabletShot} width="2064" height="2752" alt="iPad in portrait orientation with the settings panel below the clock"/></a>
                    <figcaption>iPad · Portrait layout</figcaption>
                </figure>
            </div>
            <p>Simulator screenshots from the mobile preview. The store link above opens the Mac version.</p>
        </section>
        <ProductLinks product={product} title="Clear answers before you use the app.">
            <a href={FLIP_CLOCK_PRODUCT.repositoryUrl} target="_blank" rel="noreferrer noopener">
                Project and screenshots
            </a>
        </ProductLinks>
    </ProductPage>
)

export const FlipClockSupportPage: React.FC = () => (
    <ProductPage product={product}>
        <article className={styles.document}>
            <DocumentHeader
                eyebrow="Support"
                title="Help with FlipClock Display"
                lead="For setup, weather, purchases, display behavior, or accessibility questions, contact the developer directly."
            />

            <section className={styles.contactCard}>
                <div>
                    <p className={styles.cardLabel}>Support email</p>
                    <a className={styles.emailAddress} href={`mailto:${SUPPORT_EMAIL}`}>
                        {SUPPORT_EMAIL}
                    </a>
                    <p>For Mac, iPhone and iPad questions, contact VM North.</p>
                </div>
                <MailButton
                    email={SUPPORT_EMAIL}
                    label="Email support"
                    subject="FlipClock Display Support"
                />
            </section>

            <section className={styles.documentSection}>
                <h2>What to include</h2>
                <ul>
                    <li>Your FlipClock Display version. On Mac, see Settings → About / Links.</li>
                    <li>Your device model and version of macOS, iOS or iPadOS.</li>
                    <li>Steps to reproduce the issue. On iPhone or iPad, include the screen orientation and whether you were using the app, a widget or StandBy.</li>
                    <li>A screenshot if it helps. Please remove personal or sensitive information first.</li>
                    <li>For purchase issues, never send passwords or full payment-card details.</li>
                </ul>
            </section>

            <section className={styles.documentSection}>
                <h2>Quick checks</h2>
                <p>The Mac 1.4 preview includes free sync for 11 display settings and an expanded Pro forecast.</p>
                <div className={styles.supportGrid}>
                    <div>
                        <h3>Set up sync in 1.4</h3>
                        <p><a href={syncPreview} target="_blank" rel="noreferrer">View General with iCloud enabled (simulated sync)</a></p>
                        <p>Use the same Apple Account and enable iCloud Keychain on both compatible devices. In Settings → General, select the iCloud row below Language on the device whose settings you want to share, then on the second device. Change Date size to check both directions. The active app checks every second. Delivery depends on iCloud.</p>
                    </div>
                    <div>
                        <h3>Weather and sound in 1.4 · Pro</h3>
                        <p>Double-click the forecast to see the lake in Banff. Switch between Now, Hourly and 5 days. Drag the panel or resize it from a corner. Double-click the small clock to return. Weather sounds start off. In Weather you can preview rain, wind and thunder and set a separate volume.</p>
                        <p>In the latest development preview, steady wind becomes audible at 15 km/h. Gusts start at 25 km/h when stronger than the steady wind. Rain and thunder can still play in calm weather.</p>
                    </div>
                    <div>
                        <h3>Weather or location</h3>
                        <p>
                            In Weather, choose an accuracy and select Set up weather or Update
                            location. If access is denied, check macOS System Settings →
                            Privacy &amp; Security → Location Services.
                        </p>
                    </div>
                    <div>
                        <h3>Purchase or restore</h3>
                        <p>
                            Use Restore Purchases with the same Apple ID used for the original
                            purchase. Billing and refunds are handled by Apple.
                        </p>
                    </div>
                    <div>
                        <h3>Fullscreen or displays</h3>
                        <p>
                            Close other fullscreen apps, confirm the selected display in Settings,
                            and retry Open Fullscreen.
                        </p>
                    </div>
                    <div>
                        <h3>Reset local state</h3>
                        <p>
                            Open Settings → Reset. Shared app settings removes saved coordinates;
                            Weather cache removes cached Apple Weather forecasts.
                        </p>
                    </div>
                </div>
            </section>

            <section className={styles.documentSection} id="iphone">
                <h2>iPhone and iPad · Preview</h2>
                <p>On iPadOS 18 or later, resize the window to place settings alongside the clock. Add the FlipClock widget to the Home Screen.</p>
                <p>On iPhone with iOS 18 or later, tap the clock to show controls. Turn the phone sideways for desk mode. For StandBy, charge the locked phone in landscape and add the widget. Open Weather in the app to refresh the forecast. In General, use Restore Purchases with the Apple Account used for the purchase.</p>
            </section>

            <section className={styles.documentSection} id="pro-preview">
                <h2>Pro on Mac, iPhone and iPad · Preview</h2>
                <p>Choose Yearly or Lifetime, then confirm the selected plan. Both are designed to unlock Pro on all three devices with the same Apple Account. If Pro is missing, use Restore Purchases. A three-day trial appears only if Apple confirms eligibility. The yearly plan renews automatically unless cancelled. Lifetime is a single payment.</p>
                <div className={styles.proScreens}>
                  <a href={proMac} target="_blank" rel="noreferrer"><img src={proMac} width="1440" height="1000" loading="lazy" alt="FlipClock Pro · Mac" /></a>
                  <a href={proiPad} target="_blank" rel="noreferrer"><img src={proiPad} width="2388" height="1668" loading="lazy" alt="FlipClock Pro · iPad" /></a>
                  <a href={proiPhone} target="_blank" rel="noreferrer"><img src={proiPhone} width="786" height="1704" loading="lazy" alt="FlipClock Pro · iPhone · Annual plan" /></a>
                  <a href={proLifetime} target="_blank" rel="noreferrer"><img src={proLifetime} width="786" height="1704" loading="lazy" alt="FlipClock Pro · iPhone · Lifetime purchase" /></a>
                  <a href={proLandscape} target="_blank" rel="noreferrer"><img src={proLandscape} width="1334" height="750" loading="lazy" alt="FlipClock Pro · iPhone · Landscape view" /></a>
                </div>
                <p>Development previews with sample prices. Mac in English, iPhone and iPad in Russian. Open an image to enlarge it.</p>
            </section>

            <section className={styles.documentSection}>
                <h2>Privacy and legal questions</h2>
                <p>
                    Read the <Link to={`${PRODUCT_PATH}/privacy`}>FlipClock Display Privacy Policy</Link> and
                    {" "}<Link to={`${PRODUCT_PATH}/terms`}>Terms of Use</Link>. Privacy-specific requests
                    can be sent to <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>.
                </p>
            </section>
        </article>
    </ProductPage>
)

export const FlipClockPrivacyPage: React.FC = () => (
    <ProductPage product={product}>
        <article className={styles.document}>
            <DocumentHeader
                eyebrow={`Privacy Policy · Updated December 26, 2026`}
                title="Privacy Policy for FlipClock Display"
                lead="This policy covers FlipClock Display for Mac. The iPhone and iPad preview has a separate section below. Weather and location are optional."
            />

            <section className={styles.callout}>
                <strong>The short version</strong>
                <p>
                    FlipClock Display has no advertising, analytics SDK, account system, cross-app
                    tracking, or user profiling. The app does not sell personal data. Network and
                    location access are used only for optional product features that you enable.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>Optional iCloud Keychain sync · 1.4 preview</h2>
                <p>Sync is off by default. Your Apple Account can share 11 settings across compatible devices. They cover the clock format, seconds, theme, date and weekday display, date format, size and position, OLED pixel shift, temperature units and colored weather icons. Photos, location, city name, forecasts, sounds and purchases stay out of this exchange.</p>
                <p>FlipClock uses a local copy of the previous settings to merge changes. Turn off sync under General on each device to clear that copy and stop exchanges. The shared item remains in iCloud Keychain. The developer cannot access it.</p>
            </section>

            <section className={styles.documentSection} id="iphone">
                <h2>iPhone and iPad · Preview</h2>
                <p>Photos stay on the device. If you enable weather, the app uses the location you choose to request a forecast from Apple. Widgets read a local snapshot. The optional iCloud Keychain exchange covers the same 11 preferences listed above. It excludes photos, location, forecasts and purchases. Turn off sync in General and manage location permission in iOS Settings.</p>
                <p>The app and widget share a local Keychain entry on your device. It can include the clock format, language, date colors, city, temperature unit and forecast. Coordinates stay out of the widget. Removing the saved location or disabling weather clears the widget’s weather data.</p>
                <p>Remove a custom background to clear its local copy. Your original photo stays in Photos. Purchase and restore requests go through Apple. Syncing display settings does not transfer a purchase.</p>
            </section>
            <section className={styles.documentSection}>
                <h2>1. Data processed on your Mac</h2>
                <p>Smart exclusions check activity signals on your Mac to decide when to delay launch.
                    FlipClock does not record your screen, camera or microphone or send these signals to a server.</p>
                <p>In Custom background, choose Remove to clear the local copy. Resetting shared settings
                    also removes it. Your original photo stays in place.</p>
                <p>The app can store the following information locally on your Mac:</p>
                <ul>
                    <li>Clock, theme, sound, display, idle-time, and accessibility preferences.</li>
                    <li>
                        A coarse location rounded to two decimal places (approximately 1–2 km) or
                        exact latitude and longitude, depending on the mode you choose.
                    </li>
                    <li>Location save timestamps, cached Apple Weather responses, and cached city/region labels.</li>
                    <li>A local copy of a photo or Mac wallpaper you select as the clock background.</li>
                    <li>App Store entitlement state needed to unlock Pro features.</li>
                </ul>
                <p>
                    This local information is not synced to a FlipClock account or uploaded to a
                    developer database. Forecasts refresh every 30 or 60 minutes while weather is
                    active. Settings and saved coordinates remain until you reset them or remove
                    the app data.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>2. Location permission and exact coordinates</h2>
                <p>
                    FlipClock Display requests macOS Location Services only when you press
                    Set up weather or Update location. Precise mode stores and transmits the latitude and
                    longitude returned by macOS. Coarse mode rounds both values to two decimal places
                    before they are stored or sent.
                </p>
                <p>
                    When optional weather is active, the selected coordinates are used to request a
                    forecast, determine a city or region label, and fetch available weather alerts.
                    The app does not collect continuous location history and does not request
                    location in the background simply because the clock is running.
                </p>
                <p>
                    In the Mac App Store build, the selected coordinates go directly to Apple
                    WeatherKit and Apple CLGeocoder. VM North does not receive these coordinates.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>3. Network providers, purposes, and retention</h2>
                <p>
                    Network providers receive the selected coordinates and technical request data
                    needed to return the requested service. Direct connections also expose your
                    public IP address. See the providers’ linked notices for current processing and
                    retention practices.
                </p>

                <div className={styles.providerTableWrap}>
                    <table className={styles.providerTable}>
                        <thead>
                            <tr>
                                <th>Provider</th>
                                <th>Data and purpose</th>
                                <th>Published retention</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <a href="https://developer.apple.com/weatherkit/" rel="noreferrer" target="_blank">
                                        Apple WeatherKit
                                    </a>
                                </td>
                                <td>
                                    In the Mac App Store build, selected latitude/longitude and the
                                    technical request data needed to return current conditions and
                                    forecasts go directly to Apple. Apple states that WeatherKit uses
                                    location only to provide forecasts, does not associate it with
                                    personally identifiable information, and does not track it between requests.
                                </td>
                                <td>
                                    Apple does not publish a fixed WeatherKit-specific period on the
                                    linked page. Its{" "}
                                    <a href="https://www.apple.com/legal/privacy/en-ww/" rel="noreferrer" target="_blank">
                                        general privacy policy
                                    </a>{" "}
                                    says personal data is kept only as long as necessary for the stated
                                    purpose or as required by law.
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <a href="https://www.apple.com/legal/privacy/data/en/location-services/" rel="noreferrer" target="_blank">
                                        Apple geocoding and Location Services
                                    </a>
                                </td>
                                <td>
                                    The selected coordinates are processed through Apple's native
                                    geocoding service to obtain a city and region label. The Mac App
                                    Store build does not send this request through VM North or a
                                    developer-owned proxy.
                                </td>
                                <td>
                                    Apple's Location Services notice does not publish a fixed period
                                    for these geocoding requests. Apple handles collected information
                                    under its{" "}
                                    <a href="https://www.apple.com/legal/privacy/en-ww/" rel="noreferrer" target="_blank">
                                        general privacy policy
                                    </a>.
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p>
                    An explicitly enabled non-App-Store diagnostic build can use the{" "}
                    <a href="https://open-meteo.com/en/terms" rel="noreferrer" target="_blank">
                        Open-Meteo diagnostic fallback
                    </a>{" "}
                    for forecasts. That fallback is not active in the Mac App Store version.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>4. How to disable weather or location</h2>
                <ul>
                    <li>Turn Weather off in FlipClock Display Settings to stop weather requests.</li>
                    <li>Turn Use saved location off in Weather settings to stop using those coordinates.</li>
                    <li>
                        Revoke permission in macOS System Settings → Privacy &amp; Security →
                        Location Services → FlipClock Display.
                    </li>
                </ul>
                <p>
                    Turning Weather or Use saved location off stops active use but does not by itself
                    erase the previously saved coordinates.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>5. How to delete local coordinates and caches</h2>
                <ol>
                    <li>Open FlipClock Display Settings.</li>
                    <li>Select Reset.</li>
                    <li>
                        Keep Shared app settings selected to delete saved coarse/precise coordinates
                        and their timestamps.
                    </li>
                    <li>
                        Keep Weather cache selected to delete cached Apple Weather forecasts.
                    </li>
                    <li>Confirm the reset.</li>
                </ol>
                <p>
                    Removing FlipClock Display and its application data also removes locally stored
                    settings and caches. A local reset cannot delete provider security logs that
                    were already created; those follow the provider periods above.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>6. Website, purchases, and contact</h2>
                <p>
                    These product pages are hosted separately from the app. The web host receives
                    ordinary IP and request data. They also load the VMNorth support chat independently
                    of the portfolio website’s consent-based analytics choice; both are described in
                    the separate <Link to="/privacy">website privacy notice</Link>. FlipClock Display
                    itself contains no analytics or advertising.
                </p>
                <p>
                    Apple processes App Store purchases, subscription management, refunds, and
                    related transaction data under Apple’s own policies. FlipClock Display receives
                    only the entitlement result needed to unlock purchased features.
                </p>
                <p>
                    For privacy questions or requests, email{" "}
                    <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. General product support
                    is available at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
                </p>
            </section>
        </article>
    </ProductPage>
)

export const FlipClockTermsPage: React.FC = () => (
    <ProductPage product={product}>
        <article className={styles.document}>
            <DocumentHeader
                eyebrow={`Terms of Use · Updated ${LAST_UPDATED}`}
                title="Terms of Use for FlipClock Display"
                lead="These terms govern your use of the FlipClock Display macOS application and its optional services."
            />

            <section className={styles.documentSection}>
                <p>These terms cover the Mac release. For the iPhone and iPad preview, see <Link to="/flipclock/support#iphone">mobile help</Link> and <Link to="/flipclock/privacy#iphone">privacy controls</Link>.</p>
                <h2>1. Agreement and license</h2>
                <p>
                    By downloading or using FlipClock Display, you agree to these terms. You receive
                    a personal, limited, non-exclusive, non-transferable, revocable license to use the
                    app on Apple devices you own or control, subject to the App Store rules.
                </p>
                <p>
                    Where applicable, Apple’s{" "}
                    <a
                        href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
                        rel="noreferrer"
                        target="_blank"
                    >
                        Standard Licensed Application End User License Agreement
                    </a>{" "}
                    also applies. If these terms conflict with mandatory App Store terms, the
                    mandatory App Store terms control.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>2. Free and Pro features</h2>
                <p>
                    Core clock features may be available without purchase. Optional Pro features can
                    include premium themes, weather, launch at login, idle-time control, night
                    dimming modes, and multi-display features. Feature availability may depend on
                    macOS capabilities and the app version.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>3. Purchases and subscriptions</h2>
                <ul>
                    <li>Payment is charged to your Apple ID when Apple confirms the purchase.</li>
                    <li>
                        A yearly subscription renews automatically unless cancelled through your
                        Apple account settings before the renewal deadline shown by Apple.
                    </li>
                    <li>A lifetime purchase is a one-time license for the offered Pro entitlement.</li>
                    <li>Prices, taxes, refunds, billing, and cancellation are handled by Apple.</li>
                    <li>Restore Purchases requires the same Apple ID used for the original purchase.</li>
                </ul>
            </section>

            <section className={styles.documentSection}>
                <h2>4. Weather, location, and alerts</h2>
                <p>
                    Apple WeatherKit provides weather and available alerts, and Apple CLGeocoder
                    derives the city or region label.
                    Data can be delayed, unavailable, incomplete, or inaccurate. FlipClock Display is
                    not an emergency-warning system and must not be your only source for safety-critical,
                    travel, medical, or property-protection decisions. Follow official local authorities
                    during severe weather.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>5. Acceptable use</h2>
                <p>You may not:</p>
                <ul>
                    <li>Use the app or its network features unlawfully or to abuse provider services.</li>
                    <li>Attempt to bypass purchase validation or access controls.</li>
                    <li>Interfere with the app, provider APIs, servers, rate limits, or other users.</li>
                    <li>
                        Copy, redistribute, resell, or reverse engineer the app except where applicable
                        law expressly permits it.
                    </li>
                </ul>
            </section>

            <section className={styles.documentSection}>
                <h2>6. Availability, changes, and termination</h2>
                <p>
                    The app and third-party services are provided on an “as available” basis.
                    Features may be changed, suspended, or discontinued when required for security,
                    provider compatibility, legal compliance, or product maintenance. Your license
                    may end if you materially violate these terms.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>7. Disclaimer and limitation of liability</h2>
                <p>
                    To the maximum extent permitted by law, FlipClock Display is provided without
                    warranties of uninterrupted operation, availability, merchantability, fitness
                    for a particular purpose, or accuracy of third-party data. The developer is not
                    liable for indirect, incidental, special, consequential, or punitive losses
                    arising from use of the app or unavailable/inaccurate third-party information.
                    Nothing in these terms excludes rights or liability that cannot lawfully be
                    excluded.
                </p>
            </section>

            <section className={styles.documentSection}>
                <h2>8. Governing law and contact</h2>
                <p>
                    These terms are governed by the applicable laws of Ontario and Canada, without
                    limiting mandatory consumer protections that apply where you live. Questions
                    about these terms can be sent to <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>.
                    Product support is available at{" "}
                    <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
                </p>
            </section>
        </article>
    </ProductPage>
)
