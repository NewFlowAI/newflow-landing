import { NextRequest, NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"

export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json()

    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { message: "Server is not configured (missing DATABASE_URL)." },
        { status: 500 }
      )
    }

    if (!email || typeof email !== "string") {
      return NextResponse.json({ message: "Email is required" }, { status: 400 })
    }

    const normalizedEmail = email.trim().toLowerCase()
    const safeName = name ? String(name).trim().slice(0, 120) : null

    const sql = neon(process.env.DATABASE_URL)

    // Assumes a table `waitlist(email text unique, name text, created_at timestamptz default now())`
    await sql`insert into waitlist (email, name) values (${normalizedEmail}, ${safeName})`

    return NextResponse.json({ ok: true })
  } catch (error: any) {
    const code = error?.code || error?.cause?.code
    const message = error?.message || "Unknown error"

    if (code === "23505" || /duplicate key/i.test(message)) {
      return NextResponse.json({ message: "Already on the waitlist" }, { status: 409 })
    }

    console.error("Waitlist insert failed", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}


