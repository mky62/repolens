// @/app/api/session.ts (or create it in a lib folder)
"use server"

import { cookies } from "next/headers"
import { prisma } from "@/lib/prisma"

export async function getSession() {
  try {
    const cookieStore = await cookies()
    const sessionId = cookieStore.get("session_id")?.value

    if (!sessionId) {
      return null
    }

    const session = await prisma.session.findUnique({
      where: { id: sessionId },
      include: {
        user: true
      }
    })

    if (!session) {
      return null
    }

    // Check if session is expired
    if (session.expiresAt && new Date(session.expiresAt) < new Date()) {
      return null
    }

    return session.user
  } catch (error) {
    console.error("Error getting session:", error)
    return null
  }
}