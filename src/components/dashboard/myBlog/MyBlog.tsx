"use client"

import Image from "next/image"
import Link from "next/link"
import { Blog } from "@/types/blog"
import {
  CalendarDays,
  Eye,
  FileText,
  MoreVertical,
  Pencil,
  Plus,
  Star,
  Trash2,
} from "lucide-react"
import BlogDetailsDialog from "../shared/BlogDetailsDialog"

interface MyBlogsProps {
  blogs: Blog[]
}

export default function MyBlogs({ blogs }: MyBlogsProps) {
  const publishedBlogs = blogs.filter(
    (blog) => blog.status === "PUBLISHED"
  ).length

  const draftBlogs = blogs.filter(
    (blog) => blog.status === "DRAFT"
  ).length

  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            My Blogs
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage, edit and track all your blog posts.
          </p>
        </div>

        <Link
          href="/dashboard/create-blog"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Create New Blog
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <StatCard
          title="Total Blogs"
          value={blogs?.length}
          icon={<FileText size={22} />}
        />

        <StatCard
          title="Published"
          value={publishedBlogs}
          icon={<Eye size={22} />}
        />

        <StatCard
          title="Drafts"
          value={draftBlogs}
          icon={<Pencil size={22} />}
        />

      </div>

      {/* Blog List */}
      <div>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            All Posts
          </h2>

          <span className="text-sm text-muted-foreground">
            {blogs?.length} posts
          </span>
        </div>

        {blogs?.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-16 text-center">
            <FileText size={45} className="text-muted-foreground" />

            <h3 className="mt-4 text-lg font-semibold">
              No blogs found
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Start sharing your thoughts with the world.
            </p>

            <Link
              href="/dashboard/create-blog"
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm text-white hover:bg-blue-700"
            >
              Create Your First Blog
            </Link>
          </div>
        ) : (

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">

            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="group overflow-hidden rounded-xl border bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >

                {/* Image */}
                <div className="relative h-52 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={blog.coverImage}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 1280px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />

                  {blog.isFeatured && (
                    <span className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-black">
                      <Star size={13} />
                      Featured
                    </span>
                  )}

                  <span
                    className={`absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
                      blog.status === "PUBLISHED"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {blog.status}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-4 p-5">

                  {/* Category & Date */}
                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-600 dark:bg-blue-950">
                      {blog.category.name}
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays size={14} />

                      {new Date(blog.createdAt).toLocaleDateString(
                        "en-US",
                        {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        }
                      )}
                    </span>

                  </div>

                  {/* Title */}
                  <h3 className="line-clamp-2 text-lg font-bold transition hover:text-blue-600">
                    {blog.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {blog.excerpt}
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-between border-t pt-4 dark:border-zinc-800">

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {blog.author.name}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        Author
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex shrink-0 items-center gap-2">

                      <Link
                        href={`/dashboard/my-blogs/${blog.slug}`}
                        title="View Blog"
                        className="rounded-lg border p-2 transition hover:bg-gray-100 dark:hover:bg-zinc-800"
                      >
                        <Eye size={17} />
                      </Link>
                     

                      <Link
                        href={`/dashboard/edit-blog/${blog.id}`}
                        title="Edit Blog"
                        className="rounded-lg border p-2 transition hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-zinc-800"
                      >
                        <Pencil size={17} />
                      </Link>

                      <button
                        title="More actions"
                        className="rounded-lg border p-2 transition hover:bg-gray-100 dark:hover:bg-zinc-800"
                      >
                        <MoreVertical size={17} />
                      </button>

                    </div>

                  </div>

                </div>
              </article>
            ))}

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
    <div className="flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

      <div>
        <p className="text-sm text-muted-foreground">
          {title}
        </p>

        <h3 className="mt-2 text-2xl font-bold">
          {value}
        </h3>
      </div>

      <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-950">
        {icon}
      </div>

    </div>
  )
}