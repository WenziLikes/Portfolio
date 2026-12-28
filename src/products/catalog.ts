// Storefront releases only. Keep preview builds separate from the public version.
const macOS = "13"
const macPreview = "1.4.0"
export const FLIP_CLOCK_PRODUCT = {
    appStoreId: 6759590290,
    appStoreUrl: "https://apps.apple.com/ca/app/flipclock-display/id6759590290?mt=12",
    bundleId: "com.vm.flipclock",
    category: "Utilities",
    macOS,
    minimumOsVersion: `macOS ${macOS}.0 or later`,
    name: "FlipClock Display",
    productPath: "/flipclock",
    releaseDate: "2026-08-10",
    repositoryUrl: "https://github.com/WenziLikes/FlipClock",
    storeName: "Mac App Store",
    trialDays: 3,
    preview: { macVersion: macPreview, mac: macPreview.replace(/\.0$/, ""), mobile: "1.1.0", minimumOS: "18" },
    build: 18,
    version: "1.2.0",
    versionReleaseDate: "2026-11-28",
} as const

export const VM_ONE_PRODUCT = {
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
    build: 153,
    simulatorCapture: "0.1.82 (152)",
    version: "0.1.83",
    versionReleaseDate: "2026-12-28",
    storeName: "App Store",
    studioUrl: "https://booking.vmnorth.com/login",
    stack: ["Next.js", "React Native", "TypeScript", "PostgreSQL", "Expo"],
}
