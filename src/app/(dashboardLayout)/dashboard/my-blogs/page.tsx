import MyBlogs from "@/components/dashboard/myBlog/MyBlog"
import { getMyBlogs } from "@/services/blog/blog.action"



export default async function MyBlogsPage() {
  const response = await getMyBlogs()

  const blogs = response.success ? response.data ?? [] : []

  console.log("blogs: > ", blogs)

  return <MyBlogs blogs={blogs} />
}