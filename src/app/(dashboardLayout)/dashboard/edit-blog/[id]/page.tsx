import { notFound } from "next/navigation"

import {
  getMyBlogById,
  getCategories,
} from "@/services/blog/blog.action"
import UpdateBlogForm from "@/components/dashboard/update-blog/UpdateBlogForm"



interface EditBlogPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function EditBlogPage({
  params,
}: EditBlogPageProps) {
  const { id } = await params

  const [blogResponse, categories] = await Promise.all([
    getMyBlogById(id),
    getCategories(),
  ])

  if (!blogResponse.success || !blogResponse.data) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold md:text-3xl">
          Update Blog
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Make changes to your existing blog post.
        </p>
      </div>

      <UpdateBlogForm
        blog={blogResponse.data}
        categories={categories}
      />
    </div>
  )
}