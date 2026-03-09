"use server"

import argon2 from "argon2"
import { z } from 'zod'
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { signinSchema } from "@/lib/schemas"

export async function handleAuth(formData: FormData) {

  const raw = {
    username: formData.get("username"),
    gitusername: formData.get("gitusername"),
    password: formData.get("password")
  }

  const parsed = signinSchema.safeParse(raw)

    if (!parsed.success) {

    const tree = z.treeifyError(parsed.error)

    return {
      errors: {
        username: tree.properties?.username?.errors ?? [],
        gitusername: tree.properties?.gitusername?.errors ?? [],
        password: tree.properties?.password?.errors ?? []
      }
    }
  }


  const { username, gitusername, password } = parsed.data

  const usernameLC = username.toLowerCase()

  const existingUser = await prisma.user.findUnique({
    where: { username: usernameLC }
  })

  // LOGIN FLOW
  if (existingUser) {

    const valid = await argon2.verify(
      existingUser.password,
      password
    )

    
    if (!valid) {
      return {
        errors: {
          password: ["Invalid credentials"]
        }
      }
    }

    redirect("/dashboard")
  }

  // SIGNUP FLOW
  const hashedPassword = await argon2.hash(password)

  await prisma.user.create({
    data: {
      username: usernameLC,
      password: hashedPassword,
      ghusername: gitusername
    }
  })

  redirect("/dashboard")
}