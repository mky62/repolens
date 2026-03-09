import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const cookieStore = await cookies()
  const sessionId = cookieStore.get("session_id")?.value

  if (!sessionId) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  const session = await prisma.session.findUnique({
    where: { id: sessionId }
  })

  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  if (session.expiresAt < new Date()) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  return NextResponse.json({ ok: true })
}