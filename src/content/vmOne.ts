import bookingPage720 from "../assets/img/projects/vm-one-720.webp"
import bookingPage1440 from "../assets/img/projects/vm-one-1440.webp"

import {VM_ONE_PRODUCT} from "../products/catalog"

export const VM_ONE = {
    ...VM_ONE_PRODUCT,
    preview: {
        alt: "VM One booking page for Willow Studio with services, calendar and booking summary",
        height: 1000,
        src: bookingPage1440,
        srcSet: `${bookingPage720} 720w, ${bookingPage1440} 1440w`,
        width: 1440,
    },
}
