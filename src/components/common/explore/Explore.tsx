"use client"

import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import {
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Loader2,
} from "lucide-react"

import { useDebounce } from "@/hooks/use-debounce"
import { getAllBlogs } from "@/services/blog/blog.action"
import ExploreBlogCard from "./Explore-Blog-Card"
import BlogCard from "../home/blog/BlogCard"

const Explore = () => {
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)

  const debouncedSearch = useDebounce(search, 500)

  const { data, isLoading, isFetching, isError, refetch } = useQuery({
    queryKey: ["explore-blogs", debouncedSearch, page],

    queryFn: () =>
      getAllBlogs({
        search: debouncedSearch,
        page,
        limit: 9,
      }),

    staleTime: 60 * 1000,
  })

const blogs = data?.data?.data ?? [];
const meta = data?.data?.meta;

  const handleSearch = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <section className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-600">
            <BookOpen size={16} />
            Discover Knowledge
          </span>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Explore <span className="text-emerald-600">Stories</span>
          </h1>

          <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
            Discover interesting ideas, learn something new, and explore stories
            from writers around the world.
          </p>
        </section>

        {/* Search */}
        <section className="mx-auto mt-10 max-w-2xl">
          <div className="relative">
            <Search
              size={21}
              className="absolute top-1/2 left-5 -translate-y-1/2 text-muted-foreground"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search stories, topics, authors..."
              className="h-14 w-full rounded-xl border border-border bg-card pr-12 pl-14 text-sm transition-all outline-none placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
            />

            {search && (
              <button
                onClick={() => handleSearch("")}
                className="absolute top-1/2 right-5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X size={19} />
              </button>
            )}
          </div>

          <p className="mt-3 text-center text-xs text-muted-foreground">
            Search by title, topic, author or category.
          </p>
        </section>

        {/* Blog Section */}
        <section className="mt-16">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">
                {debouncedSearch ? "Search Results" : "Discover Stories"}
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                {meta
                  ? `${meta.total} stories found`
                  : "Explore the latest published stories"}
              </p>
            </div>

            {isFetching && !isLoading && (
              <Loader2 size={20} className="animate-spin text-emerald-600" />
            )}
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-border"
                >
                  <div className="aspect-[16/10] animate-pulse bg-muted" />

                  <div className="space-y-4 p-5">
                    <div className="h-3 w-20 animate-pulse rounded bg-muted" />
                    <div className="h-6 w-full animate-pulse rounded bg-muted" />
                    <div className="h-4 w-full animate-pulse rounded bg-muted" />
                    <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {isError && !isLoading && (
            <div className="rounded-2xl border border-border py-16 text-center">
              <p className="text-muted-foreground">
                Something went wrong while fetching blogs.
              </p>

              <button
                onClick={() => refetch()}
                className="mt-4 rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Blog Cards */}
          {!isLoading && !isError && blogs.length > 0 && (
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {blogs.map((blog) => (
                // <ExploreBlogCard key={blog.id} blog={blog} />
                <BlogCard key={blog.id} blog={blog} callbackUrl={"/explore"}/>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !isError && blogs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-border py-20 text-center">
              <Search size={40} className="mx-auto text-muted-foreground" />

              <h3 className="mt-5 text-xl font-bold">No stories found</h3>

              <p className="mt-2 text-sm text-muted-foreground">
                Try searching with a different keyword.
              </p>

              {search && (
                <button
                  onClick={() => handleSearch("")}
                  className="mt-5 text-sm font-semibold text-emerald-600 hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}

          {/* Pagination */}
          {!isLoading && !isError && meta && meta.totalPages > 1 && (
            <div className="mt-12 flex items-center justify-center gap-5">
              <button
                disabled={page <= 1 || isFetching}
                onClick={() => setPage((prev) => prev - 1)}
                className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <span className="text-sm font-medium text-muted-foreground">
                {meta.page} / {meta.totalPages}
              </span>

              <button
                disabled={page >= meta.totalPages || isFetching}
                onClick={() => setPage((prev) => prev + 1)}
                className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={17} />
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default Explore
