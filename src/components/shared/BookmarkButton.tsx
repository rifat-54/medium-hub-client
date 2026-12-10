"use client"

import { useState, useTransition } from "react"
import { Bookmark, Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { bookmarkBlog } from "@/services/bookmark/bookmark.action"

interface BookmarkButtonProps {
  blogId: string
  initialBookmarked?: boolean
}

export default function BookmarkButton({
  blogId,
  initialBookmarked = false,
}: BookmarkButtonProps) {

  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked)
  const [isPending, startTransition] = useTransition()

  const handleBookmark = () => {
    startTransition(async () => {
      try {
        const result = await bookmarkBlog({ blogId })

        if (!result.success) {
          toast.error(result.message || "Failed to update bookmark")
          return
        }

        setIsBookmarked((prev) => !prev)

        toast.success(
          isBookmarked
            ? "Bookmark removed successfully"
            : "Blog bookmarked successfully"
        )

      } catch (error) {
        console.error("Bookmark Error:", error)
        toast.error("Something went wrong")
      }
    })
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleBookmark}
      disabled={isPending}
      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark blog"}
      title={isBookmarked ? "Remove Bookmark" : "Bookmark Blog"}
      className={isBookmarked ? "text-primary" : ""}
    >
      {isPending ? (
        <Loader2 size={17} className="animate-spin" />
      ) : (
        <Bookmark
          size={17}
          className={isBookmarked ? "fill-current" : ""}
        />
      )}
    </Button>
  )
}