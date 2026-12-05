import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react"

import { Blog } from "@/types/blog"
import BlogActions from "./BlogActions"


interface BlogDetailsProps {
  blog: Blog
}

export default function BlogDetails({ blog }: BlogDetailsProps) {
  const formattedDate = new Date(
    blog.publishedAt || blog.createdAt,
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <main className="min-h-screen bg-background">
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-16 lg:px-8">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft size={16} />
          Back to stories
        </Link>

        {/* Blog Header */}
        <header className="mb-8 space-y-6">
          {/* Category */}
          <div>
            <span className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium capitalize text-primary">
              {blog.category.name}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            {blog.title}
          </h1>

          {/* Excerpt */}
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {blog.excerpt}
          </p>

          {/* Author & Date */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y py-5">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                {blog.author.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="text-sm font-semibold">
                  {blog.author.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {blog.author.email}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CalendarDays size={16} />
                {formattedDate}
              </div>
            </div>
          </div>
        </header>

        {/* Cover Image */}
        <div className="relative mb-10 aspect-video w-full overflow-hidden rounded-xl">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {/* Blog Content */}
        <div className="mb-12">
          <div className="whitespace-pre-line text-base leading-8 text-foreground sm:text-lg sm:leading-9">
            {blog.content}
          </div>
        </div>

        {/* Blog Actions */}
        <div className="border-y py-5">
          <BlogActions
            blogId={blog.id}
            initialLikes={blog.reactions.filter(
              (reaction) => reaction.type === "LIKE",
            ).length}
            initialDislikes={blog.reactions.filter(
              (reaction) => reaction.type === "DISLIKE",
            ).length}
          />
        </div>

        {/* Author Footer */}
        <div className="mt-10 rounded-xl border bg-muted/30 p-6">
          <p className="mb-3 text-sm text-muted-foreground">
            Written by
          </p>

          <h3 className="text-lg font-semibold">
            {blog.author.name}
          </h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Sharing knowledge, experiences, and ideas with the Medium Hub
            community.
          </p>
        </div>
      </article>
    </main>
  )
}