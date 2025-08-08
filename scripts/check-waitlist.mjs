import "dotenv/config"
import { neon } from "@neondatabase/serverless"

async function main() {
  const databaseUrl = process.env.DATABASE_URL
  if (!databaseUrl) {
    console.error("DATABASE_URL is not set. Add it to your .env file.")
    process.exit(1)
  }

  const sql = neon(databaseUrl)

  const existsResult = await sql`
    select exists (
      select 1 from information_schema.tables
      where table_schema = 'public' and table_name = 'waitlist'
    ) as exists;
  `

  const exists = !!existsResult?.[0]?.exists
  console.log("waitlist_table_exists:", exists)

  if (exists) {
    const rows = await sql`select email, name, created_at from waitlist order by created_at desc limit 5;`
    const count = await sql`select count(*)::int as count from waitlist;`
    console.log("total_count:", count?.[0]?.count ?? 0)
    console.log("latest_rows:")
    for (const row of rows) {
      console.log(`- ${row.email} | ${row.name ?? ""} | ${row.created_at}`)
    }
  }
}

main().catch((err) => {
  console.error("Error while checking waitlist table:", err)
  process.exit(1)
})


