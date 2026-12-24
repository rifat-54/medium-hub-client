import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock3, UserRound } from "lucide-react";
import { Blog } from "@/types/blog";

interface ExploreBlogCardProps {
    blog: Blog;
}

const ExploreBlogCard = ({ blog }: ExploreBlogCardProps) => {

    const readingTime = Math.max(
        1,
        Math.ceil(
            blog.content.replace(/<[^>]*>/g, "").split(/\s+/).length / 200
        )
    );

    const publishedDate = blog.publishedAt
        ? new Date(blog.publishedAt).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        })
        : "";

    return (
        <article className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Cover Image */}
            <Link
                href={`/blogs/${blog.slug}`}
                className="relative block aspect-[16/10] overflow-hidden bg-muted"
            >
                {blog.coverImage ? (
                    <Image
                        src={blog.coverImage}
                        alt={blog.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center bg-linear-to-br from-emerald-100 to-teal-200 text-emerald-800">
                        <span className="text-4xl font-bold">
                            MH
                        </span>
                    </div>
                )}

                {blog.isFeatured && (
                    <span className="absolute left-4 top-4 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                        Featured
                    </span>
                )}
            </Link>

            {/* Content */}
            <div className="p-5">

                {blog.category && (
                    <Link
                        href={`/categories/${blog.category.slug}`}
                        className="text-xs font-semibold uppercase tracking-wider text-emerald-600 hover:text-emerald-700"
                    >
                        {blog.category.name}
                    </Link>
                )}

                <Link href={`/blogs/${blog.slug}`}>
                    <h2 className="mt-3 line-clamp-2 text-xl font-bold leading-snug transition-colors group-hover:text-emerald-600">
                        {blog.title}
                    </h2>
                </Link>

                <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {blog.excerpt}
                </p>

                {/* Author */}
                <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">

                    <div className="relative flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-muted">
                        {blog.author.image ? (
                            <Image
                                src={blog.author.image}
                                alt={blog.author.name}
                                fill
                                sizes="36px"
                                className="object-cover"
                            />
                        ) : (
                            <UserRound size={18} />
                        )}
                    </div>

                    <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                            {blog.author.name}
                        </p>

                        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                                <CalendarDays size={13} />
                                {publishedDate}
                            </span>

                            <span className="flex items-center gap-1">
                                <Clock3 size={13} />
                                {readingTime} min read
                            </span>
                        </div>
                    </div>

                </div>
            </div>
        </article>
    );
};

export default ExploreBlogCard;