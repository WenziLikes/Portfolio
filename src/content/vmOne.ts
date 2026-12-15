import bookingPage720 from "../assets/img/projects/vm-one-720.webp"
import bookingPage1440 from "../assets/img/projects/vm-one-1440.webp"

export const VM_ONE = {
    name: "VM One",
    path: "/vm-one" as const,
    studioUrl: "https://booking.vmnorth.com",
    stack: ["Next.js", "React Native", "TypeScript", "PostgreSQL", "Expo"],
    preview: {
        alt: "VM One booking page for Willow Studio with services, calendar and booking summary",
        height: 1000,
        src: bookingPage1440,
        srcSet: `${bookingPage720} 720w, ${bookingPage1440} 1440w`,
        width: 1440,
    },
}
