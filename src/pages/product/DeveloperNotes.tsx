import {FLIP_CLOCK_PRODUCT, FLIP_CLOCK_STACK} from "../../content/flipClock"
import {VM_ONE} from "../../content/vmOne"
import styles from "./PortfolioDetails.module.scss"

const notes = {
    flipclock: {
        role: "Product & Desktop Developer",
        title: "How I built " + FLIP_CLOCK_PRODUCT.name,
        stack: FLIP_CLOCK_STACK,
        paragraphs: [
            "I built the clock face in Canvas 2D so you can change the layout or theme while the digits keep flipping. I connected the React interface to macOS through Tauri, Rust and Swift.",
            "I added checks for active calls, screen sharing and media playback before a scheduled launch. I also integrated WeatherKit for forecasts and StoreKit for Pro purchases.",
        ],
    },
    "vm-one": {
        role: "Full Stack Developer",
        title: "How I built " + VM_ONE.name,
        stack: VM_ONE.stack,
        paragraphs: [
            "I built the web booking flow and published the iPhone and iPad app. To prevent double bookings, I lock the studio row in PostgreSQL and check availability again before saving. I tested this with two requests for the last slot.",
            "I added WebAuthn passkeys alongside email codes. I also connected push notifications to the schedule so a specialist can open the right visit, even when the studio and the phone use different time zones.",
        ],
    },
}

export function DeveloperNotes({project}: {project: keyof typeof notes}) {
    const {role, title, stack, paragraphs} = notes[project]
    return (
        <section className={styles.notes} aria-labelledby="developer-notes">
            <div>
                <p className={styles.role}>{role}</p>
                <h2 id="developer-notes">{title}</h2>
                <ul aria-label="Technologies">
                    {stack.map(item => <li key={item}>{item}</li>)}
                </ul>
            </div>
            <div className={styles.story}>
                {paragraphs.map(text => <p key={text}>{text}</p>)}
            </div>
        </section>
    )
}
