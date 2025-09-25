"use client"
import { useEffect } from "react"

export default function HotmartSrcListener() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const src = params.get("src")
    if (src) {
      localStorage.setItem("hotmart_src", src)
      console.log("✅ src guardado en localStorage:", src)
    }
  }, [])

  return null
}
