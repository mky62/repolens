"use server"

import { redirect } from "next/navigation"
import { cookies, headers } from "next/headers"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { signinSchema } from "@/lib/schemas"
import { z } from "zod"

export async function handleAuth(formData: FormData) {
  const raw = {
    username: formData.get("username") as string,
    gitusername: formData.get("gitusername") as string,
    password: formData.get("password") as string,
  }

  const parsed = signinSchema.safeParse(raw)

  if (!parsed.success) {
    const tree = z.treeifyError(parsed.error)
    return {
      errors: {
        username: tree.properties?.username?.errors,
        gitusername: tree.properties?.gitusername?.errors,
        password: tree.properties?.password?.errors,
      }
    }
  }

  const { username, password, gitusername } = parsed.data
  const h = await headers()

  // Try sign in first — existing user
  let signInRes = null
  try {
    signInRes = await auth.api.signInUsername({
      body: { username, password },
      headers: h,
    })
  } catch (e: any) {
    console.log("Sign in error:", e?.message || e)
  }

  if (signInRes) {
    redirect("/dashboard")
  }

  // Sign in failed — try sign up as new user
  let signUpRes = null
  try {
    signUpRes = await auth.api.signUpEmail({
      body: {
        username,
        password,
        email: `${username}@placeholder.local`,
        name: username,
      },
      headers: h,
    })
  } catch (e: any) {
    console.log("Sign up error:", e?.message || e)
    return {
      errors: {
        username: [e?.message || "Sign up failed"],
      },
    }
  }

  if (!signUpRes) {
    return {
      errors: {
        username: ["Sign up failed - no response from server"],
      },
    }
  }

  // Persist gitusername to user record
  await prisma.user.update({
    where: { id: signUpRes.user.id },
    data: { gitusername },
  })

  // Set session cookie from sign up response
  if (signUpRes.token) {
    const cookieStore = await cookies()
    cookieStore.set("better-auth.session_token", signUpRes.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })
  }

  redirect("/dashboard")
}