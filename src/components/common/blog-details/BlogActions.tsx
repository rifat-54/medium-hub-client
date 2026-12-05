"use client"

import { useState } from "react"
import { MessageCircle, ThumbsDown, ThumbsUp } from "lucide-react"

import { Button } from "@/components/ui/button"

interface BlogActionsProps {
  blogId: string
  initialLikes: number
  initialDislikes: number
}

export default function BlogActions({
  blogId,
  initialLikes,
  initialDislikes,
}: BlogActionsProps) {
  const [reaction, setReaction] = useState<
    "LIKE" | "DISLIKE" | null
  >(null)

  const [likes, setLikes] = useState(initialLikes)
  const [dislikes, setDislikes] = useState(initialDislikes)

  const handleReaction = (type: "LIKE" | "DISLIKE") => {
    if (reaction === type) {
      setReaction(null)

      if (type === "LIKE") {
        setLikes((prev) => prev - 1)
      } else {
        setDislikes((prev) => prev - 1)
      }

      return
    }

    if (reaction === "LIKE") {
      setLikes((prev) => prev - 1)
    }

    if (reaction === "DISLIKE") {
      setDislikes((prev) => prev - 1)
    }

    if (type === "LIKE") {
      setLikes((prev) => prev + 1)
    } else {
      setDislikes((prev) => prev + 1)
    }

    setReaction(type)
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => handleReaction("LIKE")}
          className={reaction === "LIKE" ? "border-primary text-primary" : ""}
        >
          <ThumbsUp
            size={16}
            className={reaction === "LIKE" ? "fill-current" : ""}
          />
          {likes}
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={() => handleReaction("DISLIKE")}
          className={
            reaction === "DISLIKE"
              ? "border-destructive text-destructive"
              : ""
          }
        >
          <ThumbsDown
            size={16}
            className={reaction === "DISLIKE" ? "fill-current" : ""}
          />
          {dislikes}
        </Button>

        <Button variant="ghost" size="sm" disabled>
          <MessageCircle size={16} />
          Comments
        </Button>
      </div>
    </div>
  )
}