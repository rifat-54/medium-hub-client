"use client"

import { ReactNode, useState } from "react"
import DashboardSidebar from "./dashboard-sidebar"
import DashboardHeader from "./dashboard-header"

interface DashboardShellProps {
  children: ReactNode
  role: "USER" | "ADMIN"
}

export default function DashboardShell({
  children,
  role,
}: DashboardShellProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">

      <DashboardSidebar
        role={role}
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