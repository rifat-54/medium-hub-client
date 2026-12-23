import BlogsPost from "@/components/common/home/blog/Blog";
import ExploreCategories from "@/components/common/home/ExploreCategories";
import FeaturedStories from "@/components/common/home/FeaturedStories";
import Hero from "@/components/common/home/Hero";
import JoinCommunity from "@/components/common/home/JoinCommunity";
import PlatformStats from "@/components/common/home/PlatformStats";
import { getFeaturedBlogs } from "@/services/blog/blog.action";
import { getAllCategories } from "@/services/category/category.action";
import { getHomeStats } from "@/services/stats/publicStats";



export default async function HomePage() {

  const response=await getHomeStats()
  const blog=await getFeaturedBlogs()
  const category=await getAllCategories()
  console.log("freatre blog: ",category)

  return (
    <main className="min-h-screen bg-background">
      <Hero/>

      {/* Blog Section */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary">
              EXPLORE CONTENT
            </p>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Latest Stories
            </h2>

            <p className="text-sm text-muted-foreground sm:text-base">
              Explore the latest articles from our community.
            </p>
          </div>
        </div>

        <BlogsPost/>
      </section>

      <PlatformStats stats={response.data} />

      <FeaturedStories blogs={blog.data} />
      <ExploreCategories categories={category.data}/>
       <JoinCommunity />

    </main>
  )
}
