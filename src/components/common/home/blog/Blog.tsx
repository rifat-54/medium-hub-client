import { Blog } from "@/types/blog"
import BlogCard from "./BlogCard"
import { getAllBlogs } from "@/services/blog/blog.action"
import { getCurrentUser } from "@/services/auth/user.service"

export default async function BlogsPost() {
  const response = await getAllBlogs()

  const blogs: Blog[] = response.success ? response.data?.data || [] : []

  const user = await getCurrentUser()

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Section Heading */}
      {/* Section Heading */}
      <div className="mx-auto mb-12 max-w-3xl space-y-4 text-center">
        {/* Badge */}
        <div className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-semibold tracking-wider text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400">
          LATEST STORIES
        </div>

        {/* Heading */}
        <h2 className="text-3xl leading-tight font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Ideas Worth Reading,{" "}
          <span className="text-emerald-600 dark:text-emerald-400">
            Stories Worth Sharing
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          Discover fresh perspectives, explore interesting ideas, and learn
          something new from our growing community of writers and readers.
        </p>
      </div>

      {/* Blog Posts */}
      {blogs.length > 0 ? (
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
      ) : (
        <div className="rounded-2xl border border-dashed border-border py-16 text-center">
          <h3 className="text-xl font-semibold">No stories available yet</h3>

          <p className="mt-2 text-sm text-muted-foreground">
            Check back later for new stories.
          </p>
        </div>
      )}
    </section>
  )
}
