import AllBlogs from "@/components/dashboard/admin/all-blog/AllBlogs"
import {getAllBlogsForAdmin } from "@/services/blog/blog.action"


export default async function AllBlogsPage() {
  const response = await getAllBlogsForAdmin()

  const blogs = response.success ? response?.data ?? [] : []

  // console.log("All Blogs:", blogs)

  return <AllBlogs blogs={blogs} />
}