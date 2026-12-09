"use client"

import Image from "next/image"
import { Blog } from "@/types/blog"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  Eye,
  CalendarDays,
  User,
  Folder,
  Star,
  Clock,
  Mail,
} from "lucide-react"

interface BlogDetailsDialogProps {
  blog: Blog
}

export default function BlogDetailsDialog({
  blog,
}: BlogDetailsDialogProps) {

  const formatDate = (date: string | null) => {
    if (!date) return "Not published"

    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          title="View Blog Details"
          className="rounded-lg border p-2 transition hover:bg-gray-100 hover:text-blue-600 dark:hover:bg-zinc-800"
        >
          <Eye size={17} />
        </button>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto p-0">

        {/* Cover Image */}
        <div className="relative h-52 w-full sm:h-72">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="rounded-t-lg object-cover"
          />

          <div className="absolute left-4 top-4 flex flex-wrap gap-2">

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                blog.status === "PUBLISHED"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {blog.status}
            </span>

            {blog.isFeatured && (
              <span className="flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-black">
                <Star size={13} />
                Featured
              </span>
            )}

          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-7">

          {/* Title */}
          <DialogHeader className="space-y-3 text-left">

            <div className="flex items-center gap-2 text-sm font-medium capitalize text-blue-600">
              <Folder size={16} />
              {blog.category.name}
            </div>

            <DialogTitle className="text-xl font-bold leading-snug sm:text-2xl">
              {blog.title}
            </DialogTitle>

            <DialogDescription className="text-sm leading-6">
              {blog.excerpt}
            </DialogDescription>

          </DialogHeader>

          {/* Author Information */}
          <div className="grid grid-cols-1 gap-4 rounded-xl bg-gray-50 p-4 dark:bg-zinc-900 sm:grid-cols-2">

            <div className="flex items-center gap-3">
              <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                <User size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">
                  Author
                </p>
                <p className="truncate text-sm font-semibold">
                  {blog.author.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-full bg-purple-100 p-2 text-purple-600">
                <Mail size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">
                  Email
                </p>
                <p className="truncate text-sm font-semibold">
                  {blog.author.email}
                </p>
              </div>
            </div>

          </div>

          {/* Blog Content */}
          <section className="space-y-3">

            <h3 className="text-lg font-bold">
              Blog Content
            </h3>

            <div className="whitespace-pre-wrap break-words text-sm leading-7 text-muted-foreground">
              {blog.content}
            </div>

          </section>

          {/* Blog Information */}
          <section className="space-y-4 border-t pt-5 dark:border-zinc-800">

            <h3 className="font-semibold">
              Blog Information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <InfoItem
                icon={<CalendarDays size={17} />}
                label="Created At"
                value={formatDate(blog.createdAt)}
              />

              <InfoItem
                icon={<Clock size={17} />}
                label="Updated At"
                value={formatDate(blog.updatedAt)}
              />

              <InfoItem
                icon={<CalendarDays size={17} />}
                label="Published At"
                value={formatDate(blog.publishedAt)}
              />

              <InfoItem
                icon={<Folder size={17} />}
                label="Category"
                value={blog.category.name}
              />

            </div>

          </section>

          {/* Slug */}
          <div className="border-t pt-4 dark:border-zinc-800">
            <p className="text-xs text-muted-foreground">
              Blog Slug
            </p>

            <p className="mt-1 break-all text-sm font-medium">
              {blog.slug}
            </p>
          </div>

        </div>

      </DialogContent>
    </Dialog>
  )
}


// Reusable Information Item
function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="flex items-center gap-3">

      <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-950">
        {icon}
      </div>

      <div>
        <p className="text-xs text-muted-foreground">
          {label}
        </p>

        <p className="text-sm font-medium">
          {value}
        </p>
      </div>

    </div>
  )
}