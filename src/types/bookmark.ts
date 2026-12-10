export interface Bookmark {
  id: string
  userId: string
  blogId: string
  createdAt: string
  blog: {
    id: string
    title: string
    author: {
      id: string
      name: string
    }
    category: {
      id: string
      name: string
    }
  }
}

export interface BookmarkResponse {
  success: boolean
  message: string
  data: Bookmark[]
}