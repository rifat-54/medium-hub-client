"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  PlusCircle,
  FileText,
  Heart,
  Folder,
  Users,
  X,
  BookOpen,
  Bookmark,
} from "lucide-react"

interface DashboardSidebarProps {
  role: "USER" | "ADMIN"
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
]

export default function DashboardSidebar({
  role,
  open,
  setOpen,
}: DashboardSidebarProps) {
  const pathname = usePathname()

  const links = role === "ADMIN" ? adminLinks : userLinks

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

        {/* Bottom Role Info */}
        <div className="border-t p-5 dark:border-zinc-800">
          <div className="rounded-xl bg-gray-100 p-4 dark:bg-zinc-900">
            <p className="text-xs text-gray-500">Logged in as</p>

            <p className="mt-1 font-semibold">
              {role === "ADMIN" ? "Administrator" : "Member"}
            </p>

            <span className="mt-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              {role}
            </span>
          </div>
        </div>
      </aside>
    </>
  )
}