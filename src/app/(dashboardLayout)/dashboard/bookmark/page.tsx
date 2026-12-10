
import MyBookmarks from "@/components/dashboard/myBookmark/MyBookmarks"
import { getMyBookmarks } from "@/services/bookmark/bookmark.action"

export default async function MyBookmarksPage() {
  const response = await getMyBookmarks()

  const bookmarks = response.success ? response.data ?? [] : []

  return <MyBookmarks bookmarks={bookmarks} />
}