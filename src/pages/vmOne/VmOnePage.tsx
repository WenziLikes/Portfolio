import React from "react"
import {Link} from "react-router-dom"
import booking from "../../assets/img/projects/vm-one-booking.webp"
import calendar from "../../assets/img/projects/vm-one-calendar.webp"
import dashboard from "../../assets/img/projects/vm-one-dashboard.webp"
import {VM_ONE} from "../../content/vmOne"
import styles from "./VmOnePage.module.scss"

const VmOnePage: React.FC = () => (
    <article className={styles.page}>
        <nav className={styles.nav} aria-label="Project links">
            <Link to="/projects">&larr; All projects</Link>
            <a href={VM_ONE.studioUrl} target="_blank" rel="noreferrer noopener">Studio sign-in &#8599;</a>
        </nav>
        <header className={styles.intro}>
            <div>
                <p className={styles.meta}>Full Stack Developer &middot; 2026</p>
                <h1>{VM_ONE.name}</h1>
            </div>
            <div>
                <p>I built a booking platform for 12 service industries. Clients book online and teams manage the same schedule on the web, iOS and Android.</p>
                <p className={styles.stack}>{VM_ONE.stack.join(" \u00b7 ")}</p>
            </div>
        </header>

        <section className={styles.story}>
            <div className={styles.screens}>
                <a href={VM_ONE.preview.src}>
                    <img {...VM_ONE.preview} sizes="(max-width: 700px) 94vw, (max-width: 1200px) 72vw, 840px"/>
                </a>
                <a href={booking}>
                    <img src={booking} alt="Choosing a service in the VM One mobile app" width="600" height="1304"/>
                </a>
            </div>
            <div className={styles.caption}>
                <h2>Booking an appointment</h2>
                <p>Clients open a studio link or scan a QR code, choose a service and find a time with their preferred specialist. The booking page and mobile app both check the studio&rsquo;s calendar.</p>
            </div>
        </section>

        <section className={styles.story}>
            <div className={styles.screens}>
                <a href={calendar}>
                    <img src={calendar} alt="Appointment calendar in the VM One studio workspace" width="1440" height="1000" loading="lazy"/>
                </a>
                <a href={dashboard}>
                    <img src={dashboard} alt="Studio dashboard with upcoming appointments on iOS" width="600" height="1304" loading="lazy"/>
                </a>
            </div>
            <div className={styles.caption}>
                <h2>Managing the schedule</h2>
                <p>Staff review requests, manage appointments and see upcoming visits. When a time opens up, Smart Fill emails waitlisted clients whose service and time preferences match.</p>
            </div>
        </section>

        <section className={styles.caption}>
            <h2>Preventing double bookings</h2>
            <p>Two clients can pick the same time before either confirms. I use a PostgreSQL transaction to lock the studio record and recheck availability before saving each booking. A concurrency test verifies that only one request gets the last spot.</p>
        </section>
    </article>
)

export default VmOnePage
