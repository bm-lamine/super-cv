import { env } from "@/env"
import { db } from "@/server/db"
import { redis } from "@/server/redis"
import { redisStorage } from "@better-auth/redis-storage"
import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { nextCookies } from "better-auth/next-js"

export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.NEXT_PUBLIC_URL,

  database: drizzleAdapter(db, {
    usePlural: true,
    provider: "pg",
  }),

  secondaryStorage: redisStorage({
    client: redis,
    keyPrefix: "auth:",
  }),

  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
    },
  },

  plugins: [
    // ! Always last in the plugins
    nextCookies(),
  ],
})
