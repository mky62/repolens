
import BgDash from "@/public/signinbg.jpg"
import Image from "next/image"
import { getSession } from "@/lib/session"
import { redirect } from "next/navigation"
import QrSection from "./components/QrCode"
import ProfileGithubSection from "./components/ ProfileGithubSection"
// import RepoList from "./components/RepoList"
// import ContributionMap from "./components/ContributionMap"

export default async function DashboardPage() {
  const session = await getSession()

  if (!session) {
    redirect("/sign-in")
  }

  return (
    <div className="relative h-screen w-full overflow-hidden">

      {/* Background */}
      <Image
        src={BgDash}
        alt="background"
        fill
        className="object-cover -z-10"
      />

      {/* Main layout */}
      <div className="flex h-full gap-3 p-3">

        {/* Sidebar */}
        <aside className="w-85 shrink-0 flex flex-col gap-3">

            <ProfileGithubSection />

          <div className="h-px bg-border" />

          <QrSection />

        </aside>

        {/* Main dashboard */}
        <main className="flex-1 flex flex-col gap-3 overflow-hidden">


          {/* Contribution map */}
          <section className="border bg-card p-4">
            {/* <ContributionMap /> */}
          </section>

          {/* Repo list */}
          <section className="flex-1 overflow-y-auto border bg-card p-4">
            {/* <RepoList /> */}
          </section>

        </main>

      </div>
    </div>
  )
}