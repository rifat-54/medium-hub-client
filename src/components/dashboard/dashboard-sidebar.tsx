
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  Folder,
  Users,
  X,
  BookOpen,
  Bookmark,
  UserRound,
} from "lucide-react"

import { User } from "@/types/user"
import LogoutButton from "@/components/common/layout/LogoutButton"

interface DashboardSidebarProps {
  user: User
  open: boolean
  setOpen: (open: boolean) => void
}

const userLinks = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Create Blog",
    href: "/dashboard/create-blog",
    icon: PlusCircle,
  },
  {
    title: "My Blogs",
    href: "/dashboard/my-blogs",
    icon: FileText,
  },
  {
    title: "Bookmarks",
    href: "/dashboard/bookmark",
    icon: Bookmark,
  },
  {
    title: "My Profile",
    href: "/profile",
    icon: UserRound,
  },
]

const adminLinks = [
  {
    title: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "All Blogs",
    href: "/admin/dashboard/all-blogs",
    icon: FileText,
  },
  {
    title: "All Categories",
    href: "/admin/dashboard/categories",
    icon: Folder,
  },
  {
    title: "All Users",
    href: "/admin/dashboard/all-users",
    icon: Users,
  },
  {
    title: "My Profile",
    href: "/profile",
    icon: UserRound,
  },
]

export default function DashboardSidebar({
  user,
  open,
  setOpen,
}: DashboardSidebarProps) {
  const pathname = usePathname()

  const { role, name } = user

  const links = role === "ADMIN" ? adminLinks : userLinks

  const initials = name
    ?.split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed left-0 top-0 z-50 flex h-screen w-72 flex-col
          border-r bg-white transition-transform duration-300
          dark:border-zinc-800 dark:bg-zinc-950
          lg:translate-x-0
          ${open ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b px-6 dark:border-zinc-800">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="rounded-lg bg-blue-600 p-2 text-white">
              <BookOpen size={22} />
            </div>

            <span className="text-xl font-bold">
              Medium<span className="text-blue-600">Hub</span>
            </span>
          </Link>

          <button
            onClick={() => setOpen(false)}
            className="lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            {role === "ADMIN" ? "Administration" : "Workspace"}
          </p>

          <nav className="space-y-2">
            {links.map((link) => {
              const Icon = link.icon

              const isActive =
                pathname === link.href ||
                (link.href !== "/dashboard" &&
                  pathname.startsWith(link.href))

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`
                    flex items-center gap-3 rounded-lg px-4 py-3
                    text-sm font-medium transition-all
                    ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                        : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-zinc-800"
                    }
                  `}
                >
                  <Icon size={19} />
                  {link.title}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Bottom User Section */}
        <div className="border-t p-5 dark:border-zinc-800">

          {/* User Information */}
          <div className="flex items-center gap-3 px-2 py-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-semibold text-white">
              {initials || <UserRound size={18} />}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900 dark:text-white">
                {role === "ADMIN" ? "Administrator" : name}
              </p>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                {role === "ADMIN" ? "Admin Account" : "Member Account"}
              </p>
            </div>
          </div>

          {/* View Profile Button */}
          <Link
            href="/dashboard/profile"
            onClick={() => setOpen(false)}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-zinc-800 dark:text-gray-300 dark:hover:border-blue-900 dark:hover:bg-blue-950/30 dark:hover:text-blue-400"
          >
            <UserRound size={17} />
            View Profile
          </Link>

          {/* Logout Button */}
          <div className="mt-2">
            <LogoutButton />
          </div>
        </div>
      </aside>
    </>
  )
}
