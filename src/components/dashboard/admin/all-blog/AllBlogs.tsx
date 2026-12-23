"use client"

import { useMemo, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  Search,
  FileText,
  Eye,
  CalendarDays,
  User,
  Folder,
  Loader2,
  Filter,
} from "lucide-react"
import { toast } from "sonner"

import { Blog, BlogStatus } from "@/types/blog"

import { updateBlogStatus } from "@/services/blog/blog.action"
import Link from "next/link"

interface AllBlogsProps {
  blogs: Blog[]
}

const statuses: BlogStatus[] = [
  "DRAFT",
  "PUBLISHED",
  "ARCHIVED",
  "REJECTED",
  "BANNED",
]
export default function AllBlogs({ blogs }: AllBlogsProps) {
  const router = useRouter()

  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("ALL")

  const [isPending, startTransition] = useTransition()

  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const [selectedStatuses, setSelectedStatuses] = useState<
    Record<string, BlogStatus>
  >({})

  // Search and filter
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.author.name.toLowerCase().includes(search.toLowerCase()) ||
        blog.category.name.toLowerCase().includes(search.toLowerCase())

      const matchesStatus =
        statusFilter === "ALL" || blog.status === statusFilter

      return matchesSearch && matchesStatus
    })
  }, [blogs, search, statusFilter])

  // Statistics
  const publishedCount = blogs.filter(
    (blog) => blog.status === "PUBLISHED"
  ).length

  const draftCount = blogs.filter((blog) => blog.status === "DRAFT").length

  const rejectedCount = blogs.filter(
    (blog) => blog.status === "REJECTED"
  ).length

  // Change status
  const handleStatusChange = (blogId: string, currentStatus: BlogStatus) => {
    const newStatus = selectedStatuses[blogId]

    if (!newStatus || newStatus === currentStatus) {
      toast.error("Please select a different status")
      return
    }

    setUpdatingId(blogId)

    startTransition(async () => {
      try {
        const result = await updateBlogStatus(blogId, newStatus)

        if (!result.success) {
          toast.error(result.message || "Failed to update blog status")
          return
        }

        toast.success("Blog status updated successfully!")

        router.refresh()
      } catch (error) {
        console.error("Update Status Error:", error)
        toast.error("Something went wrong")
      } finally {
        setUpdatingId(null)
      }
    })
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          All Blogs
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Manage, review and monitor all platform blogs.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Blogs"
          value={blogs?.length}
          icon={<FileText size={22} />}
        />

        <StatCard
          title="Published"
          value={publishedCount}
          icon={<Eye size={22} />}
        />

        <StatCard
          title="Drafts"
          value={draftCount}
          icon={<FileText size={22} />}
        />

        <StatCard
          title="Rejected"
          value={rejectedCount}
          icon={<Folder size={22} />}
        />
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 rounded-xl border bg-white p-4 sm:flex-row dark:bg-zinc-900">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, author or category..."
            className="w-full rounded-lg border bg-transparent py-3 pr-4 pl-10 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div className="relative sm:w-52">
          <Filter
            size={17}
            className="absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full appearance-none rounded-lg border bg-transparent py-3 pr-4 pl-10 text-sm outline-none focus:border-blue-500"
          >
            <option value="ALL">All Statuses</option>

            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm dark:bg-zinc-900">
        <div className="flex items-center justify-between border-b p-5 dark:border-zinc-800">
          <h2 className="font-semibold">Blog Management</h2>

          <span className="text-sm text-muted-foreground">
            {filteredBlogs?.length} blogs
          </span>
        </div>

        {filteredBlogs?.length === 0 ? (
          <div className="py-16 text-center">
            <FileText size={40} className="mx-auto text-muted-foreground" />

            <h3 className="mt-4 font-semibold">No blogs found</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">
              <thead className="border-b bg-gray-50 dark:bg-zinc-800/70">
                <tr>
                  {[
                    "Blog",
                    "Author",
                    "Category",
                    "Status",
                    "Created At",
                    "View",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-xs font-semibold tracking-wider text-muted-foreground uppercase"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y dark:divide-zinc-800">
                {filteredBlogs.map((blog) => (
                  <tr
                    key={blog.id}
                    className="transition hover:bg-gray-50 dark:hover:bg-zinc-800/50"
                  >
                    {/* Blog */}
                    <td className="px-5 py-5">
                      <div className="max-w-xs">
                        <p className="line-clamp-2 text-sm font-semibold">
                          {blog.title}
                        </p>

                        <p className="mt-1 text-xs text-muted-foreground">
                          {blog.slug}
                        </p>
                      </div>
                    </td>

                    {/* Author */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-sm">
                        <User size={15} className="text-muted-foreground" />
                        {blog.author.name}
                      </div>
                    </td>

                    {/* Category */}
                    <td className="px-5 py-5">
                      <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 capitalize dark:bg-blue-950 dark:text-blue-300">
                        {blog.category.name}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-5">
                      <StatusBadge status={blog.status} />
                    </td>

                    {/* Created Date */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays size={15} />

                        {new Date(blog.createdAt).toLocaleDateString("en-US", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </div>
                    </td>
                    {/* View */}
                    <td className="px-5 py-5">
                      <Link
                        href={`/admin/dashboard/all-blogs/${blog.slug}`}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-900"
                      >
                        <Eye size={14} />
                        View
                      </Link>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2">
                        {/* View Details */}
                        {/* <BlogDetailsDialog blog={blog} /> */}

                        {/* Change Status */}
                        <select
                          value={selectedStatuses[blog.id] ?? blog.status}
                          onChange={(e) =>
                            setSelectedStatuses((prev) => ({
                              ...prev,
                              [blog.id]: e.target.value as BlogStatus,
                            }))
                          }
                          disabled={isPending}
                          className="max-w-32 rounded-lg border bg-transparent px-2 py-2 text-xs outline-none focus:border-blue-500"
                        >
                          {statuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>

                        <button
                          onClick={() =>
                            handleStatusChange(blog.id, blog.status)
                          }
                          disabled={
                            isPending ||
                            updatingId === blog.id ||
                            !selectedStatuses[blog.id] ||
                            selectedStatuses[blog.id] === blog.status
                          }
                          className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {updatingId === blog.id ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            "Update"
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// Statistics Card
function StatCard({
  title,
  value,
  icon,
}: {
  title: string
  value: number
  icon: React.ReactNode
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm dark:bg-zinc-900">
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>

        <h3 className="mt-2 text-2xl font-bold">{value}</h3>
      </div>

      <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-950">
        {icon}
      </div>
    </div>
  )
}

// Status Badge
function StatusBadge({ status }: { status: BlogStatus }) {
  const styles: Record<BlogStatus, string> = {
    DRAFT: "bg-yellow-100 text-yellow-700",
    PUBLISHED: "bg-green-100 text-green-700",
    ARCHIVED: "bg-blue-100 text-blue-700",
    REJECTED: "bg-red-100 text-red-700",
    BANNED: "bg-gray-200 text-gray-700",
  }

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  )
}
