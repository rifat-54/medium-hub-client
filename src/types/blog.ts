export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface BlogAuthor {
  id: string;
  name: string;
  email: string;
  image:string
}

// Blog status must be a string union, not an interface.
export type BlogStatus =
  | "DRAFT"
  | "PUBLISHED"
  | "ARCHIVED"
  | "REJECTED"
  | "BANNED";

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  status: BlogStatus;
  isFeatured: boolean;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  category: BlogCategory;
  author: BlogAuthor;
  reactionsCount: {
    likes: number;
    dislikes: number;
  };
  reactions: {
    userId: string;
    type: "LIKE" | "DISLIKE";
  }[];
}

export interface BlogPagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface PaginatedBlogs {
    data: Blog[];
    meta: BlogPagination;
}

export interface CreateBlogPayload {
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  status: BlogStatus;
  isFeatured: boolean;
  categoryId: string | null;
}

export interface UpdateBlogPayload {
  title: string;
  excerpt: string;
  content: string;
  coverImage: string | null;
  status: BlogStatus;
  isFeatured: boolean;
  categoryId: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug?: string | undefined;
  description?: string | null;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}