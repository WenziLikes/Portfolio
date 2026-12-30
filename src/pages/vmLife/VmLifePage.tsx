import React from "react"
import {Link, useLocation} from "react-router-dom"
import {ProductPage} from "../product/ProductPage"
import ui from "./VmLifePage.module.scss"

const product = {
    name: "VM Life", icon: "/vm-life-media/icon.png", platform: "iPhone",
    path: "/vm-life", supportUrl: "https://vmnorth.com/vm-life/support", privacyUrl: "https://vmnorth.com/vm-life/privacy",
    termsUrl: "https://vmnorth.com/vm-life/terms", appStoreUrl: "/vm-life#screens", storeName: "See app",
    version: "1.0", versionReleaseDate: "",
}

const screens = [
    ["today", "Plan your day", "Compare today’s bills and tasks, then mark a payment as complete."],
    ["calendar", "See the week ahead", "Select a day and add a deadline to Apple Calendar."],
    ["bills", "Check the amount", "See the amount due and check how each bill entered your workspace."],
    ["trust", "Manage your data", "Review access, export your records or delete your account in Trust Centre."],
    ["start", "Choose how to start", "Set up your workspace now or skip connections and add a task by hand."],
]

const Overview = () => <>
    <section className={ui.hero}>
        <div>
            <p className={ui.label}>iPhone preview · iOS 17+</p>
            <h1>VM Life</h1>
            <p className={ui.lead}>A daily planner for the things you need to pay, file and remember.</p>
            <p>Start with a bill or a task. Check the amount and deadline, add a reminder, then mark it done. Your daily overview updates as you go.</p>
            <p className={ui.note}>In private testing. The screens below use sample records.</p>
        </div>
        <div className={ui.pair} aria-hidden="true">
            <img src="/vm-life-media/calendar.png" alt="" width="660" height="1434"/>
            <img src="/vm-life-media/today.png" alt="" width="660" height="1434"/>
        </div>
    </section>
    <section id="screens" className={ui.gallery}>
        <h2>Inside the app</h2>
        <div className={ui.rail}>
            {screens.map(([id, title, detail]) => <figure key={id}>
                <a href={"/vm-life-media/" + id + ".png"} aria-label={"Enlarge screenshot · " + title}>
                    <img src={"/vm-life-media/" + id + ".png"} alt={title + " in VM Life"} width="660" height="1434" loading="lazy"/>
                </a>
                <figcaption><strong>{title}</strong>{detail}</figcaption>
            </figure>)}
        </div>
    </section>
    <section className={ui.build}>
        <p className={ui.label}>Developer notes</p>
        <h2>From a bill to a reminder</h2>
        <p>I built the iPhone app in SwiftUI and the API in Java with Spring Boot and PostgreSQL. The daily overview and calendar read the same records. A bill keeps its source so you can check an amount before marking it paid.</p>
        <p>For testing, I use an isolated database and exercise the iPhone interface with XCTest. The same flow creates the sample bills and tasks in this gallery.</p>
        <Link to="/vm-life/support">Get help with VM Life →</Link>
    </section>
</>

const Support = () => <>
    <h1>VM Life support</h1>
    <p>For help with sign-in, reminders or a connection, email <a href="mailto:support@vmnorth.com">support@vmnorth.com</a>. Include VM Life, your iOS version and the steps that led to the issue. Keep passwords, verification codes, bills and banking details out of your message.</p>
    <h2>How do I start?</h2>
    <p>VM Life is in private testing. On iPhone, use Sign in with Apple or an invited Google account. Choose Skip for now during setup to use manual entries. Tap Add in the daily overview, select Task or Bill, enter a title and date, then save.</p>
    <h2>How do I set a reminder?</h2>
    <p>Open Calendar and allow notifications. Check iPhone Settings under Notifications for VM Life. To copy a deadline to your own calendar, tap Add to Apple Calendar and save the event.</p>
    <h2>How do I disconnect a source?</h2>
    <p>Open Settings and review Integrations. Export the data you want to keep before clearing connections. If you set up forwarding, also remove the filter at your email provider.</p>
    <h2>How do I delete my account?</h2>
    <p>Open Settings in VM Life. In Trust Centre choose Export my data to keep a copy, then Delete my account and confirm Delete data. This permanently removes the active workspace. Remove any remaining passkey in Passwords on your device. If you cannot sign in, contact <a href="mailto:privacy@vmnorth.com">privacy@vmnorth.com</a> for assistance.</p>
</>

const Privacy = () => <>
    <h1>VM Life privacy policy</h1>
    <p>VM North · December 29, 2026</p>
    <p>This policy covers the VM Life iPhone app and its web workspace. Contact VM North at <a href="mailto:privacy@vmnorth.com">privacy@vmnorth.com</a> for privacy requests. Available connections depend on your account and the current stage of testing.</p>
    <h2>Account and security</h2>
    <p>When you sign in, we use an account identifier, the name and email shared by Apple or Google, session information and security records to provide and protect access. A passkey adds a credential identifier and public verification data. Your private key stays with your passkey provider. Face ID runs on your device.</p>
    <h2>Records you add</h2>
    <p>We process titles, amounts, dates, tasks, calendar entries, files, home and vehicle records and your sharing choices to organise your workspace. Documents and messages can include personal, financial, school or health information. Only add records you have permission to use. People you invite to your family group can see items shared with them.</p>
    <h2>Email and connected services</h2>
    <p>If you connect Gmail or iCloud Mail, the service processes connection credentials, relevant message content, sender details, dates, extracted fields and source references to suggest bills, deliveries and deadlines. With forwarding, the filters in your mailbox control which messages are sent. We retain extracted information and review decisions. Forwarding confirmation codes expire or are removed after use.</p>
    <p>Google data is used to provide the features you request, subject to the <a href="https://developers.google.com/workspace/workspace-api-user-data-developer-policy">Google Workspace API User Data and Developer Policy</a>, including Limited Use. We do not sell email data or use it for advertising or training general-purpose AI models.</p>
    <p>During bank testing, Plaid Sandbox supplies simulated transactions. The service uses connection tokens, account identifiers, dates, amounts and merchant names to match bills and show spending. Shipment lookups send a carrier and tracking number to AfterShip when enabled. Vehicle lookups use government vehicle or recall services. Exporting a calendar event sends a copy to the calendar you select.</p>
    <h2>Reminders and assistance</h2>
    <p>Local reminders use your device. If enabled, remote alerts use an Apple push token linked to the workspace. Dictation is processed on the device. When you submit a question, the service uses its text and relevant workspace records to prepare a response. The pilot uses local extraction and matching rules.</p>
    <h2>Service providers and storage</h2>
    <p>VM North uses infrastructure providers including Hetzner for hosting and Cloudflare for network delivery and protection. Servers process connection details such as IP addresses to deliver requests. Processing may take place outside your country. We share data with providers as needed to operate the service, with people you choose, or as required by law. We do not use your workspace for advertising or cross-app tracking.</p>
    <h2>Control, retention and deletion</h2>
    <p>Workspace records are kept until removed through the app or account deletion. VM Life keeps its security history for 30 days. Backup copies expire as backups rotate. We retain support and incident correspondence as needed to handle your request, protect the service and meet legal obligations.</p>
    <p>In Settings, open Trust Centre to inspect permissions, export records, disconnect sources or delete your account. Download original documents separately. Deleting the account removes the active workspace, sessions, device registrations and server-side passkey records. Remove email forwarding rules and copies you exported to other services separately. <Link to="/vm-life/support">See instructions for account deletion.</Link></p>
    <p>Contact us for access, corrections, deletion, withdrawal of consent or a privacy concern. We may need to verify your identity. We will publish material changes here and seek any necessary permissions before using data for a new purpose.</p>
</>

const Terms = () => <>
    <h1>VM Life terms of use</h1>
    <p>VM North · December 29, 2026</p>
    <p>VM Life is a personal organisation service in private testing. Access and connected services may change. The current pilot uses simulated bank data. Viewing the plan comparison does not start a purchase or a subscription.</p>
    <h2>Your account</h2>
    <p>Keep your sign-in methods secure. Only connect accounts and upload or share records that you have permission to use. Review family group membership before sharing a file. Do not misuse the service or interfere with other people’s accounts.</p>
    <h2>Check important information</h2>
    <p>Review the original source before relying on a date, amount or suggested match. Reminders can be delayed and imported information may be incomplete. Marking a bill as paid records your choice in VM Life. It does not transfer money. The app does not provide financial, medical or legal advice.</p>
    <h2>Leaving the service</h2>
    <p>You can export records, disconnect sources or delete your account in Trust Centre. The <Link to="/vm-life/privacy">privacy policy</Link> explains what we process and retain. Contact <a href="mailto:support@vmnorth.com">support@vmnorth.com</a> if you need help.</p>
    <p>The <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Apple Standard EULA</a> applies to the App Store application. These terms do not limit rights that apply under consumer law.</p>
</>

const pages = {overview: Overview, support: Support, privacy: Privacy, terms: Terms}
export function VmLifePage({page}: {page: keyof typeof pages}) {
    const Content = pages[page]
    const {hash, key} = useLocation()
    React.useEffect(() => {
        if (hash === "#screens") document.getElementById("screens")?.scrollIntoView()
        else window.scrollTo(0, 0)
    }, [page, hash, key])
    return <ProductPage product={product}>
        <div className={page === "overview" ? ui.content : ui.article}><Content/></div>
    </ProductPage>
}
