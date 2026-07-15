import { env } from "@/env"
import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
  plugins: [],
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: env.NEXT_PUBLIC_URL,
})
