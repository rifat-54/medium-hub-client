"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ThumbsDown, ThumbsUp, MessageCircle, ArrowUpRight } from "lucide-react"

import { Blog } from "@/types/blog"
import { Button } from "@/components/ui/button"
import { reactToBlog } from "@/services/blog/reaction.action"
import { User } from "@/types/auth"
import BookmarkButton from "@/components/shared/BookmarkButton"

interface BlogCardProps {
  blog: Blog
  user?: User | null
  callbackUrl?:string | undefined,
  initialLikes?: number
  initialDislikes?: number
  userReaction?: "LIKE" | "DISLIKE" | null
  onReaction?: (blogId: string, reaction: "LIKE" | "DISLIKE") => void
}

export default function BlogCard({
  blog,
  callbackUrl,
  initialLikes = 0,
  initialDislikes = 0,
  userReaction = null,
  onReaction,
}: BlogCardProps) {
  const [reaction, setReaction] = useState(userReaction)

  const [likes, setLikes] = useState(initialLikes)
  const [dislikes, setDislikes] = useState(initialDislikes)

  const handleReaction = async (blogId: string, type: "LIKE" | "DISLIKE") => {
    try {
      // 1. Call the API
      const response = await reactToBlog({
        blogId,
        type,
      })

      // 2. Check API response
      if (!response.success) {
        console.log("Failed to react:", response.message)
        return
      }

      // 3. Update UI only after API success
      const previousReaction = reaction

      // User clicked the same reaction
      if (previousReaction === type) {
        setReaction(null)

        if (type === "LIKE") {
          setLikes((prev) => prev - 1)
        } else {
          setDislikes((prev) => prev - 1)
        }

        return
      }

      // Remove previous reaction count
      if (previousReaction === "LIKE") {
        setLikes((prev) => prev - 1)
      }

      if (previousReaction === "DISLIKE") {
        setDislikes((prev) => prev - 1)
      }

      // Add new reaction count
      if (type === "LIKE") {
        setLikes((prev) => prev + 1)
      } else {
        setDislikes((prev) => prev + 1)
      }

      setReaction(type)

      onReaction?.(blogId, type)
    } catch (error) {
      console.error("Reaction error:", error)
    }
  }

  const formattedDate = new Date(
    blog.publishedAt || blog.createdAt
  ).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  return (
    <article className="group overflow-hidden rounded-xl border bg-card transition-all hover:-translate-y-1 hover:shadow-lg">
      {/* Cover Image */}
      <Link href={`/blogs/${blog.slug}`}>
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <span className="absolute top-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium capitalize backdrop-blur">
            {blog.category.name}
          </span>
        </div>
      </Link>

      {/* Blog Content */}
      <div className="space-y-4 p-5">
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">
            {formattedDate} · By {blog.author.name}
          </p>

          <Link href={`/blogs/${blog.slug}`}>
            <h2 className="line-clamp-2 text-xl font-semibold transition-colors group-hover:text-primary">
              {blog.title}
            </h2>
          </Link>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {blog.excerpt}
          </p>
        </div>

        {/* Read More */}
        <Link
          href={`/blog/${blog.slug}?callbackUrl=${callbackUrl ?encodeURIComponent(callbackUrl):""}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          Read More
          <ArrowUpRight size={16} />
        </Link>

        {/* Footer Actions */}
        <div className="flex items-center justify-between border-t pt-4">
          <div className="flex items-center gap-3">
            {/* Like */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleReaction(blog.id, "LIKE")}
              className={reaction === "LIKE" ? "text-primary" : ""}
              aria-label="Like blog"
            >
              <ThumbsUp
                size={17}
                className={reaction === "LIKE" ? "fill-current" : ""}
              />
              {likes}
            </Button>

            {/* Dislike */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleReaction(blog.id, "DISLIKE")}
              className={reaction === "DISLIKE" ? "text-destructive" : ""}
              aria-label="Dislike blog"
            >
              <ThumbsDown
                size={17}
                className={reaction === "DISLIKE" ? "fill-current" : ""}
              />
              {dislikes}
            </Button>

              {/* Bookmark */}
  <BookmarkButton blogId={blog.id} />


            {/* Future Comments */}
            <Button
              variant="ghost"
              size="sm"
              disabled
              aria-label="Comments coming soon"
            >
              <MessageCircle size={17} />
              <span>0</span>
            </Button>
          </div>
        </div>
      </div>
    </article>
  )
}
