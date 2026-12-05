
import { Blog } from "@/types/blog"
import BlogCard from "./BlogCard"
import { getAllBlogs } from "@/services/blog/blog.action"

interface BlogsPageProps {
  blogs: Blog[]
}

const blogs: Blog[] = await getAllBlogs().then((response) => {
  if (response.success) {
    return response.data || []
  }
  return []
})

console.log(blogs)

export default function BlogsPost() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          initialLikes={blog.reactions.likes}
          initialDislikes={blog.reactions.dislikes}
        />
      ))}
    </div>
  )
}