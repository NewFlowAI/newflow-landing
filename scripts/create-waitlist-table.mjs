import "dotenv/config"
import { neon } from "@neondatabase/serverless"

async function main() {
  const databaseUrl = process.env.DATABASE_URL
  if (!databaseUrl) {
    console.error("DATABASE_URL is not set. Add it to your .env file.")
    process.exit(1)
  }

  const sql = neon(databaseUrl)

  await sql`
    create table if not exists public.waitlist (
      email text primary key,
      name text,
      created_at timestamptz not null default now()
    );
  `

  console.log("waitlist table ensured")
}

main().catch((err) => {
  console.error("Error creating waitlist table:", err)
  process.exit(1)
})


