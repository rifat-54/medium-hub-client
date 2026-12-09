"use client"

import { Menu, Bell } from "lucide-react"

interface DashboardHeaderProps {
  setOpen: (open: boolean) => void
}

export default function DashboardHeader({
  setOpen,
}: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white/90 px-4 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/90 md:px-8">

      <div className="flex items-center gap-4">
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-zinc-800 lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div>
          <h1 className="text-lg font-bold md:text-xl">
            Dashboard
          </h1>

          <p className="hidden text-sm text-gray-500 sm:block">
            Welcome to your Medium Hub workspace.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-zinc-800">
          <Bell size={21} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
          M
        </div>
      </div>
    </header>
  )
}