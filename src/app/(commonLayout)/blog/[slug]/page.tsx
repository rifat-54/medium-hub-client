
import BlogDetails from "@/components/common/blog-details/BlogDetails"
import { getBlogBySlug } from "@/services/blog/blog.action"
import { notFound } from "next/navigation"

interface BlogPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params

  const response = await getBlogBySlug(slug)

  if (!response?.data) {
    notFound()
  }

  return <BlogDetails blog={response.data} />
}