"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import {
  Bookmark,
  Eye,
  Trash2,
  CalendarDays,
  Folder,
  User,
  Loader2,
  BookOpen,
} from "lucide-react"

import { Bookmark as BookmarkType } from "@/types/bookmark"


import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { bookmarkBlog } from "@/services/bookmark/bookmark.action"


interface MyBookmarksProps {
  bookmarks: BookmarkType[]
}

export default function MyBookmarks({
  bookmarks: initialBookmarks,
}: MyBookmarksProps) {

  const router = useRouter()

  const [bookmarks, setBookmarks] = useState(initialBookmarks)
  const [isPending, startTransition] = useTransition()

  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleRemoveBookmark = (id: string) => {
    setDeletingId(id)

    startTransition(async () => {
      try {
        const result = await bookmarkBlog({blogId: id})

        if (!result.success) {
          toast.error(result.message || "Failed to remove bookmark")
          return
        }

        setBookmarks((prev) =>
          prev.filter((bookmark) => bookmark.blogId !== id)
        )

        toast.success("Bookmark removed successfully!")

        router.refresh()

      } catch (error) {
        console.error("Remove Bookmark Error:", error)
        toast.error("Something went wrong")
      } finally {
        setDeletingId(null)
      }
    })
  }

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            My Bookmarks
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage all your saved articles in one place.
          </p>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-xl border bg-white px-5 py-3 dark:bg-zinc-900">
          <Bookmark className="text-blue-600" size={22} />

          <div>
            <p className="text-xl font-bold">
              {bookmarks.length}
            </p>

            <p className="text-xs text-muted-foreground">
              Saved Blogs
            </p>
          </div>
        </div>

      </div>


      {/* Bookmark Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm dark:bg-zinc-900">

        {bookmarks.length === 0 ? (

          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">

            <div className="rounded-full bg-blue-50 p-5 text-blue-600 dark:bg-blue-950">
              <BookOpen size={35} />
            </div>

            <h3 className="mt-5 text-lg font-semibold">
              No bookmarks yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              You haven&apos;t saved any blogs yet. Explore articles and bookmark the ones you like.
            </p>

            <Link
              href="/blogs"
              className="mt-5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              Explore Blogs
            </Link>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[750px] text-left">

              {/* Table Header */}
              <thead className="border-b bg-gray-50 dark:bg-zinc-800/70">

                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Blog Title
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Category
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Author
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Saved At
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Actions
                  </th>
                </tr>

              </thead>


              {/* Table Body */}
              <tbody className="divide-y dark:divide-zinc-800">

                {bookmarks.map((bookmark) => (

                  <tr
                    key={bookmark.id}
                    className="transition hover:bg-gray-50 dark:hover:bg-zinc-800/50"
                  >

                    {/* Blog Title */}
                    <td className="px-6 py-5">

                      <div className="flex items-center gap-3">

                        <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-950">
                          <BookOpen size={18} />
                        </div>

                        <p className="max-w-xs truncate text-sm font-semibold">
                          {bookmark.blog.title}
                        </p>

                      </div>

                    </td>


                    {/* Category */}
                    <td className="px-6 py-5">

                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium capitalize text-blue-700 dark:bg-blue-950 dark:text-blue-300">

                        <Folder size={13} />

                        {bookmark.blog.category.name}

                      </span>

                    </td>


                    {/* Author */}
                    <td className="px-6 py-5">

                      <div className="flex items-center gap-2 text-sm">

                        <User size={15} className="text-muted-foreground" />

                        <span className="font-medium">
                          {bookmark.blog.author.name}
                        </span>

                      </div>

                    </td>


                    {/* Saved Date */}
                    <td className="px-6 py-5">

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">

                        <CalendarDays size={15} />

                        {new Date(bookmark.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}

                      </div>

                    </td>


                    {/* Actions */}
                    <td className="px-6 py-5">

                      <div className="flex items-center justify-end gap-2">

                        {/* View Details */}
                        <Link
                          href={`/blog/${bookmark.blogId}`}
                          title="View Blog Details"
                          className="rounded-lg border p-2 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-zinc-800"
                        >
                          <Eye size={17} />
                        </Link>


                        {/* Remove Bookmark */}
                        <AlertDialog>

                          <AlertDialogTrigger asChild>

                            <button
                              disabled={isPending}
                              title="Remove Bookmark"
                              className="rounded-lg border p-2 text-red-500 transition hover:border-red-500 hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950"
                            >
                              <Trash2 size={17} />
                            </button>

                          </AlertDialogTrigger>


                          <AlertDialogContent>

                            <AlertDialogHeader>

                              <AlertDialogTitle>
                                Remove Bookmark?
                              </AlertDialogTitle>

                              <AlertDialogDescription>
                                Are you sure you want to remove
                                {" "}
                                <strong>{bookmark.blog.title}</strong>
                                {" "}
                                from your bookmarks?
                              </AlertDialogDescription>

                            </AlertDialogHeader>


                            <AlertDialogFooter>

                              <AlertDialogCancel>
                                Cancel
                              </AlertDialogCancel>

                              <AlertDialogAction
                                disabled={isPending}
                                onClick={() =>
                                  handleRemoveBookmark(bookmark.blogId)
                                }
                                className="bg-red-600 text-white hover:bg-red-700"
                              >
                                {deletingId === bookmark.id ? (
                                  <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Removing...
                                  </>
                                ) : (
                                  "Remove"
                                )}
                              </AlertDialogAction>

                            </AlertDialogFooter>

                          </AlertDialogContent>

                        </AlertDialog>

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