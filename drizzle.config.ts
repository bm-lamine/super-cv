import { env } from "@/env"
import { Config } from "drizzle-kit"

export default {
  dialect: "postgresql",
  schema: "./src/server/db/schema.ts",
  dbCredentials: { url: env.DATABASE_URL },
  tablesFilter: ["super_cv_*"],
} satisfies Config
