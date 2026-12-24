import Link from "next/link";
import {
    ArrowUpRight,
    BookOpen,
    Hash,
} from "lucide-react";

import { Category } from "@/types/category";

interface CategoryCardProps {
    category: Category;
}

const CategoryCard = ({ category }: CategoryCardProps) => {

    return (
        <Link
            href={`/categories/${category.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-lg"
        >

            {/* Decorative Background */}
            <div className="absolute -right-8 -top-8 size-32 rounded-full bg-emerald-500/5 transition-transform duration-500 group-hover:scale-150" />

            <div className="relative">

                {/* Icon */}
                <div className="flex items-center justify-between">

                    <div className="flex size-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600">
                        <Hash size={24} />
                    </div>

                    <ArrowUpRight
                        size={22}
                        className="text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-emerald-600"
                    />

                </div>

                {/* Category Name */}
                <h2 className="mt-6 text-xl font-bold transition-colors group-hover:text-emerald-600">
                    {category.name}
                </h2>

                {/* Description */}
                <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-muted-foreground">
                    {category.description || "Explore interesting stories and ideas in this category."}
                </p>

                {/* Blog Count */}
                <div className="mt-6 flex items-center gap-2 border-t border-border pt-4 text-sm text-muted-foreground">

                    <BookOpen size={16} />

                    <span>
                        {category.blogCount}{" "}
                        {category.blogCount === 1 ? "Story" : "Stories"}
                    </span>

                </div>

            </div>

        </Link>
    );
};

export default CategoryCard;