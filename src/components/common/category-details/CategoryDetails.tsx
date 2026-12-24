"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
    Search,
    X,
    BookOpen,
    ArrowLeft,
    Loader2,
} from "lucide-react";

import { useDebounce } from "@/hooks/use-debounce";
import { Blog } from "@/types/blog";
import BlogCard from "../home/blog/BlogCard";
import { getAllBlogs } from "@/services/blog/blog.action";

interface BlogMeta {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

interface CategoryDetailsProps {
    slug: string;
    initialBlogs: Blog[];
    initialMeta: BlogMeta | null;
}

const CategoryDetails = ({
    slug,
    initialBlogs,
    initialMeta,
}: CategoryDetailsProps) => {

    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);

    const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
    const [meta, setMeta] = useState<BlogMeta | null>(initialMeta);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [retry, setRetry] = useState(0);

    const debouncedSearch = useDebounce(search, 500);
    const initialRender = useRef(true);

    useEffect(() => {
        if (initialRender.current) {
            initialRender.current = false;
            return;
        }

        let active = true;

        const fetchBlogs = async () => {
            try {
                setLoading(true);
                setError(false);

                const result = await getAllBlogs({
                    search: debouncedSearch,
                    categorySlug: slug,
                    page,
                    limit: 9,
                });

                if (!active) return;

                if (result.success && result.data) {
                    setBlogs(result.data.data);
                    setMeta(result.data.meta);
                } else {
                    setError(true);
                }

            } catch (error) {
                console.error(error);
                if (active) setError(true);

            } finally {
                if (active) setLoading(false);
            }
        };

        fetchBlogs();

        return () => {
            active = false;
        };

    }, [debouncedSearch, page, slug, retry]);

    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    return (
        <main className="min-h-screen bg-background">

            <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

                {/* Back Button */}
                <Link
                    href="/categories"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-emerald-600"
                >
                    <ArrowLeft size={17} />
                    All Categories
                </Link>

                {/* Page Header */}
                <section className="mx-auto mt-12 max-w-3xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-600">
                        <BookOpen size={16} />
                        Explore Category
                    </span>

                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                        Category Stories
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                        Explore interesting stories and articles in this category.
                    </p>

                </section>

                {/* Search */}
                <section className="mx-auto mt-10 max-w-2xl">

                    <div className="relative">

                        <Search
                            size={21}
                            className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                            placeholder="Search stories in this category..."
                            className="h-14 w-full rounded-xl border border-border bg-card pl-14 pr-12 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                        />

                        {search && (
                            <button
                                onClick={() => handleSearch("")}
                                aria-label="Clear search"
                                className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                <X size={19} />
                            </button>
                        )}

                    </div>

                </section>

                {/* Blogs */}
                <section className="mt-16">

                    <div className="mb-8 flex items-center justify-between">

                        <div>
                            <h2 className="text-2xl font-bold">
                                {search ? "Search Results" : "Latest Stories"}
                            </h2>

                            <p className="mt-2 text-sm text-muted-foreground">
                                {meta?.total ?? 0} stories found
                            </p>
                        </div>

                        {loading && (
                            <Loader2
                                size={20}
                                className="animate-spin text-emerald-600"
                            />
                        )}

                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-80 animate-pulse rounded-2xl bg-muted"
                                />
                            ))}
                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="py-16 text-center">
                            <p className="text-muted-foreground">
                                Unable to load stories. Please try again.
                            </p>

                            <button
                                onClick={() => setRetry((prev) => prev + 1)}
                                className="mt-5 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white"
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Blog Cards */}
                    {!loading && !error && blogs.length > 0 && (
                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {blogs.map((blog) => (
                                <BlogCard
                                    key={blog.id}
                                    blog={blog}
                                    callbackUrl={`/categories/${slug}`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && blogs.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-border px-5 py-20 text-center">

                            <BookOpen
                                size={40}
                                className="mx-auto text-muted-foreground"
                            />

                            <h3 className="mt-5 text-xl font-bold">
                                {search
                                    ? "No stories found"
                                    : "No blogs in this category yet"}
                            </h3>

                            <p className="mt-3 text-sm text-muted-foreground">
                                {search
                                    ? "Try another search keyword."
                                    : "There are currently no published blogs in this category. Please check back later."}
                            </p>

                            {search ? (
                                <button
                                    onClick={() => handleSearch("")}
                                    className="mt-6 text-sm font-semibold text-emerald-600 hover:underline"
                                >
                                    Clear Search
                                </button>
                            ) : (
                                <Link
                                    href="/categories"
                                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white"
                                >
                                    <ArrowLeft size={16} />
                                    Back to Categories
                                </Link>
                            )}

                        </div>
                    )}

                    {/* Pagination */}
                    {!loading && !error && meta && meta.totalPages > 1 && (
                        <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

                            <button
                                disabled={page <= 1}
                                onClick={() => setPage((prev) => prev - 1)}
                                className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <span className="text-sm text-muted-foreground">
                                Page {meta.page} of {meta.totalPages}
                            </span>

                            <button
                                disabled={page >= meta.totalPages}
                                onClick={() => setPage((prev) => prev + 1)}
                                className="rounded-lg border border-border px-4 py-2 text-sm disabled:opacity-40"
                            >
                                Next
                            </button>

                        </div>
                    )}

                </section>

            </div>

        </main>
    );
};

export default CategoryDetails;