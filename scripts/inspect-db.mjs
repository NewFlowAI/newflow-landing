import "dotenv/config"
import { neon } from "@neondatabase/serverless"

async function main() {
  const databaseUrl = process.env.DATABASE_URL
  if (!databaseUrl) {
    console.error("DATABASE_URL is not set. Add it to your environment.")
    process.exit(1)
  }

  const sql = neon(databaseUrl)

  const tables = await sql`
    select table_schema, table_name
    from information_schema.tables
    where table_schema = 'public' and table_type = 'BASE TABLE'
    order by table_name;
  `
  console.log("public_tables:", tables.map((r) => r.table_name))

  const existsResult = await sql`
    select exists (
      select 1 from information_schema.tables
      where table_schema = 'public' and table_name = 'waitlist'
    ) as exists;
  `
  const waitlistExists = !!existsResult?.[0]?.exists
  console.log("waitlist_exists:", waitlistExists)

  if (waitlistExists) {
    const columns = await sql`
      select column_name, data_type, is_nullable, column_default
      from information_schema.columns
      where table_schema = 'public' and table_name = 'waitlist'
      order by ordinal_position;
    `
    console.log("waitlist_columns:", columns)

    const indexes = await sql`
      select indexname, indexdef
      from pg_indexes
      where schemaname = 'public' and tablename = 'waitlist';
    `
    console.log("waitlist_indexes:", indexes)

    const constraints = await sql`
      select conname, contype
      from pg_constraint c
      join pg_class t on c.conrelid = t.oid
      join pg_namespace n on n.oid = t.relnamespace
      where n.nspname = 'public' and t.relname = 'waitlist';
    `
    console.log("waitlist_constraints:", constraints)

    const count = await sql`select count(*)::int as count from public.waitlist;`
    console.log("waitlist_row_count:", count?.[0]?.count ?? 0)
  }
}

main().catch((err) => {
  console.error("inspect-db failed", err)
  process.exit(1)
})


