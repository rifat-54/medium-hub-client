"use client"

import { ReactNode, useState } from "react"
import DashboardSidebar from "./dashboard-sidebar"
import DashboardHeader from "./dashboard-header"
import { User } from "@/types/user"

interface DashboardShellProps {
  children: ReactNode
  user:User
  
}

export default function DashboardShell({
  children,
  user
}: DashboardShellProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">

      <DashboardSidebar
        user={user}
        open={open}
        setOpen={setOpen}
      />

      <div className="min-h-screen lg:pl-72">

        <DashboardHeader setOpen={setOpen} />

        <main className="p-4 md:p-8">
          {children}
        </main>

      </div>
    </div>
  )
}