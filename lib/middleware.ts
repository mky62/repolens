import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {

  const sessionId = req.cookies.get("session_id")?.value

  if (!sessionId) {
    return NextResponse.redirect(new URL("/sign-in", req.url))
  }

  const res = await fetch(`${req.nextUrl.origin}/api/session`, {
    headers: {
      cookie: `session_id=${sessionId}`
    }
  })

  if (!res.ok) {
    return NextResponse.redirect(new URL("/sign-in", req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*"]
}