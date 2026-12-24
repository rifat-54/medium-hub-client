import BlogsPost from "@/components/common/home/blog/Blog"
import ExploreCategories from "@/components/common/home/ExploreCategories"
import FeaturedStories from "@/components/common/home/FeaturedStories"
import Hero from "@/components/common/home/Hero"
import JoinCommunity from "@/components/common/home/JoinCommunity"
import PlatformStats from "@/components/common/home/PlatformStats"
import { getFeaturedBlogs } from "@/services/blog/blog.action"
import { getAllCategories } from "@/services/category/category.action"
import { getHomeStats } from "@/services/stats/publicStats"

export default async function HomePage() {
  const response = await getHomeStats()
  const blog = await getFeaturedBlogs()
  const category = await getAllCategories()
  // console.log("freatre blog: ", category)

  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <BlogsPost />

      <PlatformStats stats={response.data} />

      <FeaturedStories blogs={blog.data} />
      <ExploreCategories categories={category.data} />
      <JoinCommunity />
    </main>
  )
}
