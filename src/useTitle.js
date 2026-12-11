import { useEffect } from "react"

export function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — LLPM` : "LLPM — Live Like Patrick Moore"
  }, [title])
}
