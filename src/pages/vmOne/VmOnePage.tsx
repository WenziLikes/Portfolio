import signIn from "../../assets/img/projects/vm-one-passkey.webp"
import alertExample from "../../assets/img/projects/vm-one-alert.webp"
import React from "react"
import {Link} from "react-router-dom"
import booking from "../../assets/img/projects/vm-one-booking.webp"
import calendar from "../../assets/img/projects/vm-one-calendar.webp"
import dashboard from "../../assets/img/projects/vm-one-dashboard.webp"
import vmOneIcon from "../../assets/img/projects/vm-one-icon.png"
import {VM_ONE} from "../../content/vmOne"
import {ProductActions, ProductLinks, ProductPage, ProductRelease, ProductUpdates} from "../product/ProductPage"
import styles from "../product/ProductPage.module.scss"
import vm from "./VmOnePage.module.scss"

const product = {
    ...VM_ONE,
    icon: vmOneIcon,
    platform: "iPhone and iPad",
}

const VmOnePage: React.FC = () => (
    <ProductPage product={product}>
        <article>
            <section className={styles.hero}>
                <div>
                    <p className={styles.eyebrow}>Appointments and studio scheduling</p>
                    <h1>{product.name}</h1>
                    <p className={styles.heroLead}>
                        Choose a service and book a time. Studio teams manage appointments, staff schedules and waitlists in one calendar.
                    </p>

                    <ProductActions product={product}/>

                    <ul className={styles.trustList}>
                        <li>iOS and iPadOS {product.minimumOsVersion} or later</li>
                        <li>Free with in-app purchases</li>
                        <li>12 service industries</li>
                    </ul>
                </div>

                <div className={styles.previewCard}>
                    <div className={vm.phones}>
                        <a href={booking}>
                            <img src={booking} alt="Choosing a service in the VM One mobile app" width="600" height="1304"/>
                        </a>
                        <a href={dashboard}>
                            <img src={dashboard} alt="Studio dashboard with upcoming appointments on iOS" width="600" height="1304"/>
                        </a>
                    </div>
                    <ProductRelease product={product} stack="React Native &middot; Expo &middot; TypeScript"/>
                </div>
            </section>

            <section className={styles.featureGrid} aria-label="VM One highlights">
                <article>
                    <span>01</span>
                    <h2>Book from a link</h2>
                    <p>Open a studio link or scan its QR code to choose a service, a specialist and an available time.</p>
                </article>
                <article>
                    <span>02</span>
                    <h2>Plan the day</h2>
                    <p>Review requests and upcoming visits in one schedule, whether a client booked on the web or in the app.</p>
                </article>
                <article>
                    <span>03</span>
                    <h2>Fill cancellations</h2>
                    <p>When a slot opens, Smart Fill emails waitlisted clients whose service and time preferences match.</p>
                </article>
            </section>

            <ProductUpdates product={product}>
                <li>Sign in to your studio with a passkey on supported iPhones and iPads or request a code by email.</li>
                <li>Specialists can enable alerts in My schedule and tap a notification to find their assigned appointment.</li>
            </ProductUpdates>

            <section className={vm.web}>
                <p className={styles.eyebrow}>Full Stack Developer &middot; 2026</p>
                <h2>One calendar across web and mobile</h2>
                <p>I built the booking platform for web, iOS and Android and published VM One for iPhone and iPad.</p>
                <p>{VM_ONE.stack.join(" \u00b7 ")}</p>
                <div className={vm.screens}>
                    <a href={VM_ONE.preview.src}>
                        <img {...VM_ONE.preview} sizes="(max-width: 900px) 96vw, (max-width: 1200px) 48vw, 580px" loading="lazy"/>
                    </a>
                    <a href={calendar}>
                        <img src={calendar} alt="Appointment calendar in the VM One studio workspace" width="1440" height="1000" loading="lazy"/>
                    </a>
                </div>
                <h3>Booking and repeat visits</h3>
                <p>Clients can browse by category and recover booking links by email on a new device.
                    Studios can plan repeat visits, offer packages, set follow-up rules and request deposits for eligible bookings.</p>
                <h3>Preventing double bookings</h3>
                <p>
                    Two clients can pick the same time before either confirms. I use a PostgreSQL transaction to lock
                    the studio record and recheck availability before saving each booking. A concurrency test verifies
                    that only one request gets the last spot.
                </p>
                <section id="studio-alerts" aria-labelledby="studio-alerts-title">
                <h3 id="studio-alerts-title">Signing in and finding the right appointment</h3>
                <p>
                    I added WebAuthn passkeys to the studio workspace. On the web and supported iPhones and iPads, team members can use a
                    passkey or request an email code. A passkey belongs to the person across all their studios.
                </p>
                <p>
                    Tapping an assigned booking alert opens the day of the visit in the studio’s time zone and highlights the appointment.
                    Owners and managers can open the booking directly.
                </p>
                <div className={styles.devicePair}>
                    <figure>
                        <a href={signIn}><img src={signIn} width="1320" height="2868" loading="lazy" alt="Enlarge the iPhone screen showing passkey and email options"/></a>
                        <figcaption>Sign in to your studio</figcaption>
                    </figure>
                    <figure>
                        <a href={alertExample}><img src={alertExample} width="1320" height="2868" loading="lazy" alt="My schedule with the assigned consultation outlined"/></a>
                        <figcaption>Find the assigned visit</figcaption>
                    </figure>
                </div>
                <p>VM One 0.1.82 (152) on iPhone simulators. The sign-in screen comes from the release build. A simulated alert selects a sample booking.</p>
                </section>
                <div className={styles.actionRow}>
                    <Link className={styles.secondaryAction} to="/projects">&larr; All projects</Link>
                    <a className={styles.secondaryAction} href={product.studioUrl} target="_blank" rel="noreferrer noopener">
                        Studio sign-in
                    </a>
                </div>
            </section>
        </article>

        <ProductLinks product={product} title="VM One support and policies"/>
    </ProductPage>
)

export default VmOnePage
