export interface BlogCategory {
  id: string
  name: string
  slug: string
  description: string | null
}

export interface BlogAuthor {
  id: string
  name: string
  email: string
}

export interface Blog {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  coverImage: string
  status: "PUBLISHED" | "DRAFT"
  isFeatured: boolean
  publishedAt: string | null
  createdAt: string
  updatedAt: string
  category: BlogCategory
  author: BlogAuthor
  reactions: {
    likes: number
    dislikes: number
  }
}