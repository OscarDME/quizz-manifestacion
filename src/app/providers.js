"use client"

import { PostHogProvider } from "posthog-js/react"
import posthog from "@/lib/posthog"

export default function Providers({ children }) {
  return <PostHogProvider client={posthog}>{children}</PostHogProvider>
}
