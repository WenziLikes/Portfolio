import bookingPage720 from "../assets/img/projects/vm-one-720.webp"
import bookingPage1440 from "../assets/img/projects/vm-one-1440.webp"

export const VM_ONE = {
    appStoreId: 6840408615,
    appStoreUrl: "https://apps.apple.com/ca/app/vm-one/id6840408615",
    bundleId: "com.vmurakhin.vmone",
    minimumOsVersion: "16.4",
    name: "VM One",
    path: "/vm-one" as const,
    supportUrl: "https://booking.vmnorth.com/support",
    privacyUrl: "https://booking.vmnorth.com/privacy",
    termsUrl: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    releaseDate: "2026-12-05",
    version: "0.1.81",
    versionReleaseDate: "2026-12-14",
    storeName: "App Store",
    studioUrl: "https://booking.vmnorth.com/login",
    stack: ["Next.js", "React Native", "TypeScript", "PostgreSQL", "Expo"],
    preview: {
        alt: "VM One booking page for Willow Studio with services, calendar and booking summary",
        height: 1000,
        src: bookingPage1440,
        srcSet: `${bookingPage720} 720w, ${bookingPage1440} 1440w`,
        width: 1440,
    },
}
