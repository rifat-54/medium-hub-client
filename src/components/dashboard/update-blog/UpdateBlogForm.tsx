"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"

import { Blog, Category } from "@/types/blog"

import { updateBlog } from "@/services/blog/blog.action"

import { Loader2, Save } from "lucide-react"
import BlogEditor from "../create-blog/BlogEditor"
import { Textarea } from "@/components/ui/textarea"

const updateBlogSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),

  content: z.string().min(20, "Content is too short"),

  coverImage: z.string().url("Enter a valid image URL"),

  categoryId: z.string().min(1, "Please select a category"),

  status: z.enum(["DRAFT", "PUBLISHED"]),
})

type UpdateBlogFormValues = z.infer<typeof updateBlogSchema>

interface UpdateBlogFormProps {
  blog: Blog
  categories: Category[]
}

export default function UpdateBlogForm({
  blog,
  categories,
}: UpdateBlogFormProps) {
  const router = useRouter()

  const [isPending, startTransition] = useTransition()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateBlogFormValues>({
    resolver: zodResolver(updateBlogSchema),

    defaultValues: {
      title: blog.title,
      content: blog.content,
      coverImage: blog.coverImage,
      categoryId: blog.category.id,
      status: blog.status as "DRAFT" | "PUBLISHED",
    },
  })

  const onSubmit = (values: UpdateBlogFormValues) => {
    startTransition(async () => {
      try {
        // console.log("Updated form values:", values)

        const result = await updateBlog(blog.id, values)

        if (!result.success) {
          toast.error(result.message || "Failed to update blog")
          return
        }

        toast.success("Blog updated successfully!")

        router.push("/dashboard/my-blogs")
        router.refresh()
      } catch (error) {
        console.error("Update Blog Error:", error)
        toast.error("Something went wrong")
      }
    })
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-7 rounded-xl border bg-white p-5 shadow-sm md:p-8 dark:bg-zinc-900"
    >
      {/* Title */}
      <div className="space-y-2">
        <label className="text-sm font-semibold">Blog Title</label>

        <input
          {...register("title")}
          placeholder="Enter blog title"
          className="w-full rounded-lg border bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500"
        />

        {errors.title && (
          <p className="text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      {/* Cover Image */}
      <div className="space-y-2">
        <label className="text-sm font-semibold">Cover Image URL</label>

        <input
          {...register("coverImage")}
          placeholder="https://example.com/image.jpg"
          className="w-full rounded-lg border bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500"
        />

        {errors.coverImage && (
          <p className="text-sm text-red-500">{errors.coverImage.message}</p>
        )}
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label className="text-sm font-semibold">Category</label>

        <select
          {...register("categoryId")}
          className="w-full rounded-lg border bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="">Select category</option>

          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        {errors.categoryId && (
          <p className="text-sm text-red-500">{errors.categoryId.message}</p>
        )}
      </div>

      {/* Content Editor */}
      <div className="space-y-2">
        <label className="text-sm font-semibold">Blog Content</label>

        {/* <BlogEditor
          content={blog.content}
          onChange={(content) => {
            setEditorContent(content)
          }}
        /> */}

        <Textarea
          placeholder="Write your blog content here..."
          rows={20}
          className="min-h-[200px] resize-y"
          {...register("content")}
        />

        {errors.content && (
          <p className="text-sm text-red-500">{errors.content.message}</p>
        )}
      </div>

      {/* Status */}
      <div className="space-y-2">
        <label className="text-sm font-semibold">Blog Status</label>

        <select
          {...register("status")}
          className="w-full rounded-lg border bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="DRAFT">Draft</option>
          <option value="PUBLISHED">Published</option>
        </select>
      </div>

      {/* Submit */}
      <div className="flex flex-col-reverse justify-end gap-3 border-t pt-5 sm:flex-row">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={isPending}
          className="rounded-lg border px-6 py-3 text-sm font-medium hover:bg-gray-100 dark:hover:bg-zinc-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isPending}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <Loader2 size={17} className="animate-spin" />
              Updating...
            </>
          ) : (
            <>
              <Save size={17} />
              Update Blog
            </>
          )}
        </button>
      </div>
    </form>
  )
}
