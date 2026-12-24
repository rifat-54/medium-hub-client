
import { Blog } from "@/types/blog"
import BlogCard from "./BlogCard"
import { getAllBlogs } from "@/services/blog/blog.action"
import {getCurrentUser } from "@/services/auth/user.service";

interface BlogsPageProps {
  blogs: Blog[]
}



export default async function BlogsPost() {

 const response = await getAllBlogs();

  const blogs: Blog[] = response.success
    ? response?.data?.data || []
    : [];

// console.log("All Blogs:", blogs)

const user=await getCurrentUser()

console.log("user",user)


  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          user={user}
          initialLikes={blog.reactionsCount.likes}
          initialDislikes={blog.reactionsCount.dislikes}
        />
      ))}
    </div>
  )
}