import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
  const sessionToken = req.cookies.get("better-auth.session_token")?.value

  if (!sessionToken) {
    return NextResponse.redirect(new URL("/sign-in", req.url))
  }

  const res = await fetch(`${req.nextUrl.origin}/api/auth/get-session`, {
    headers: { cookie: `better-auth.session_token=${sessionToken}` }
  })

  if (!res.ok) {
    return NextResponse.redirect(new URL("/sign-in", req.url))
  }

  const session = await res.json()
  if (!session?.user) {
    return NextResponse.redirect(new URL("/sign-in", req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*"]
}