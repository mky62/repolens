import { z } from "zod"

const usernameValidation = z
  .string()
  .trim()
  .min(3, { message: "Must be at least 3 characters" })
  .max(12, { message: "Cannot exceed 12 characters" })
  .regex(/^[a-zA-Z0-9_]+$/, {
    message: "Only letters, numbers, and underscores allowed",
  })

const githubUsernameValidation = z
  .string()
  .trim()
  .min(2, { message: "Must be at least 2 characters" })
  .max(39, { message: "Cannot exceed 39 characters" })
  .regex(/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i, {
    message: "Invalid GitHub username format",
  })


export const signinSchema = z.object({
  gitusername: githubUsernameValidation,
  username: usernameValidation,
  password: z
    .string()
    .min(6, { message: "Password must be at least 8 characters" })
    .max(200)
})