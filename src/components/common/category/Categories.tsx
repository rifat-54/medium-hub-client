"use client";

import { useEffect, useState } from "react";

import {
    Search,
    X,
    Hash,
    Loader2,
    Layers3,
} from "lucide-react";


import { Category } from "@/types/category";
import { getAllCategoryWithSearchFeature } from "@/services/category/category.action";
import CategoryCard from "./Category-Card";



const Categories = () => {

    const [search, setSearch] = useState("");
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {

        const timer = setTimeout(async () => {

            try {
                setLoading(true);
                setError(false);

                const result = await getAllCategoryWithSearchFeature(search);

                if (result.success) {
                    setCategories(result.data);
                } else {
                    setError(true);
                }

            } catch (error) {
                console.error(error);
                setError(true);

            } finally {
                setLoading(false);
            }

        }, 500);

        return () => clearTimeout(timer);

    }, [search]);

    // console.log("all catgory: ",categories)

    return (
        <main className="min-h-screen bg-background">

            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

                {/* Header */}
                <section className="mx-auto max-w-2xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-600">
                        <Layers3 size={16} />
                        Find Your Interest
                    </span>

                    <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl">
                        Explore{" "}
                        <span className="text-emerald-600">
                            Categories
                        </span>
                    </h1>

                    <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">
                        Discover stories organized by topics.
                        Find the subjects you love and explore
                        new ideas from different writers.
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
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search categories..."
                            className="h-14 w-full rounded-xl border border-border bg-card pl-14 pr-12 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                        />

                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                aria-label="Clear search"
                                className="absolute right-5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                            >
                                <X size={19} />
                            </button>
                        )}

                    </div>

                </section>

                {/* Categories */}
                <section className="mt-16">

                    <div className="mb-8">

                        <h2 className="text-2xl font-bold">
                            {search ? "Search Results" : "All Categories"}
                        </h2>

                        <p className="mt-2 text-sm text-muted-foreground">
                            {categories.length} categories found
                        </p>

                    </div>

                    {/* Loading */}
                    {loading && (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {Array.from({ length: 8 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-64 animate-pulse rounded-2xl border border-border bg-muted/50"
                                />
                            ))}

                        </div>
                    )}

                    {/* Error */}
                    {!loading && error && (
                        <div className="py-16 text-center">
                            <p className="text-muted-foreground">
                                Unable to load categories. Please try again.
                            </p>
                        </div>
                    )}

                    {/* Category Grid */}
                    {!loading && !error && categories.length > 0 && (

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {categories.map((category) => (
                                <CategoryCard
                                    key={category.id}
                                    category={category}
                                />
                            ))}

                        </div>

                    )}

                    {/* Empty State */}
                    {!loading && !error && categories.length === 0 && (

                        <div className="rounded-2xl border border-dashed border-border py-20 text-center">

                            <Hash
                                size={40}
                                className="mx-auto text-muted-foreground"
                            />

                            <h3 className="mt-5 text-xl font-bold">
                                No categories found
                            </h3>

                            <p className="mt-2 text-sm text-muted-foreground">
                                Try searching with another keyword.
                            </p>

                        </div>

                    )}

                </section>

            </div>

        </main>
    );
};

export default Categories;