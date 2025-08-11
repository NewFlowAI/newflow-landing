import { NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json()

    const databaseUrl =
      process.env.DATABASE_URL ||
      process.env.POSTGRES_URL ||
      process.env.POSTGRES_URL_NON_POOLING ||
      process.env.POSTGRES_PRISMA_URL ||
      process.env.DATABASE_URL_UNPOOLED ||
      ""

    if (!databaseUrl) {
      return NextResponse.json(
        {
          message:
            "Server is not configured (missing database URL env: DATABASE_URL or POSTGRES_URL).",
        },
        { status: 500 }
      )
    }

    if (!email || typeof email !== "string") {
      return NextResponse.json({ message: "Email is required" }, { status: 400 })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const safeName = name ? String(name).trim().slice(0, 120) : null

    const sql = neon(databaseUrl)

    // Assumes a table `waitlist(email text unique, name text, created_at timestamptz default now())`
    await sql`insert into waitlist (email, name) values (${normalizedEmail}, ${safeName})`

    return NextResponse.json({ ok: true })
  } catch (error: any) {
    const code = error?.code || error?.cause?.code
    const message = error?.message || "Unknown error"

    if (code === "23505" || /duplicate key/i.test(message)) {
      return NextResponse.json({ message: "Already on the waitlist" }, { status: 409 })
    }

    if (code === "42P01" || /relation .* does not exist/i.test(message)) {
      return NextResponse.json(
        { message: "Database table missing: create public.waitlist (email text primary key, name text, created_at timestamptz default now())." },
        { status: 500 }
      )
    }

    console.error("Waitlist insert failed", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}







