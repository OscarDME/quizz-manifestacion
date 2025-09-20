// lib/posthog.js
import posthog from "posthog-js"

if (typeof window !== "undefined") {
  posthog.init(process.env.NEXT_PUBLIC_POSTHOG_KEY, {
    api_host: "https://us.i.posthog.com", // o tu instance si no usas cloud
    autocapture: true, // opcional, captura clicks, vistas, etc.
    capture_pageview: true,
  })
}

export default posthog
