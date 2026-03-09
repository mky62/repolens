"use client"

import { useState } from "react"
import RotatingText from "@/components/RotatingText"
import { GitHubIcon } from "@/components/icons/Icons"
import { handleAuth } from "@/app/actions/auth-action"
import AuthBg from "@/public/signinbg.jpg"
import Image from "next/image"

type FormErrors = {
  username?: string[]
  gitusername?: string[]
  password?: string[]
}

export default function SignInForm() {

  const [errors, setErrors] = useState<FormErrors>({})
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})

    const formData = new FormData(e.currentTarget)

    try {
      const result = await handleAuth(formData)
      
      if (result?.errors) {
        setErrors(result.errors)
        setIsLoading(false)
        return
      }
      
      // If no result and no error, redirect was successful
      // Next.js will handle the redirect from the server action
    } catch (err) {
      // Redirect errors are expected from Next.js
      if (err instanceof Error && err.message?.includes('NEXT_REDIRECT')) {
        // This is expected - Next.js is handling the redirect
        return
      }
      console.error('Form submission error:', err)
      setIsLoading(false)
    }
  }

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center">

      <Image
        src={AuthBg}
        alt="Authentication background"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover"
      />

      {/* Main Panel */}
      <div className="relative z-10 bg-white/20 backdrop-blur-xl rounded-2xl shadow-2xl m-4 px-6 py-12 sm:px-8 sm:py-10 space-y-10 w-full max-w-xl">

        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-geom tracking-tight text-blue-900">
            RepoLens
          </h1>

          <p className="text-md text-blue-800 flex justify-center items-center gap-1">
            Welcome back ✨
            <span className="inline-flex items-center">
              <RotatingText
                texts={[
                  "developer",
                  "builder",
                  "creator",
                  "vibe coder",
                  "contributor",
                  "innovator",
                  "engineer"
                ]}
                mainClassName="inline-flex text-xl text-white font-courgette font-bold overflow-hidden"
                staggerFrom="last"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.065}
                splitLevelClassName="overflow-hidden"
                transition={{ type: "spring", damping: 60, stiffness: 600 }}
                rotationInterval={3000}
              />
            </span>
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="max-w-sm mx-auto space-y-6">

          {/* GitHub */}
          <div className="relative">
            <label
              htmlFor="gitusername"
              className="absolute -top-2 left-3 flex items-center gap-1 rounded-2xl backdrop-blur px-2 text-sm font-medium text-gray-800"
            >
              <GitHubIcon />
              GitHub username
            </label>

            <input
              id="gitusername"
              name="gitusername"
              type="text"
              placeholder="e.g. torvalds"
              className="w-full rounded-md border border-gray-300 bg-white/70 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              required
            />

            {errors.gitusername && (
              <p className="text-red-500 text-xs mt-1">
                {errors.gitusername[0]}
              </p>
            )}
          </div>

          {/* Username */}
          <div className="relative">
            <label
              htmlFor="username"
              className="absolute -top-2 left-3 backdrop-blur rounded-2xl px-2 text-sm font-medium text-gray-800"
            >
              User Name
            </label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="e.g. codewizard"
              className="w-full rounded-md border border-gray-300 bg-white/70 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              required
            />

            {errors.username && (
              <p className="text-red-500 text-xs mt-1">
                {errors.username[0]}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <label
              htmlFor="password"
              className="absolute -top-2 left-3 backdrop-blur rounded-2xl px-2 text-sm font-medium text-gray-800"
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter password"
              className="w-full rounded-md border border-gray-300 bg-white/70 p-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              required
            />

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">
                {errors.password[0]}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center rounded-md bg-black text-white font-medium py-3 transition hover:bg-sky-700 disabled:opacity-50"
          >
            {isLoading ? "Processing..." : "Continue ▶︎"}
          </button>

        </form>

        {/* Footer */}
        <p className="text-center text-sm font-light text-blue-800">
          Be part of the{" "}
          <span className="font-semibold underline cursor-pointer text-blue-900">
            <a href="/">RepoLens</a>
          </span>{" "}
          community
        </p>

      </div>
    </div>
  )
}