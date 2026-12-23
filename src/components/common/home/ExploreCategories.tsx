import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  BriefcaseBusiness,
  Heart,
  GraduationCap,
  FlaskConical,
  Plane,
  Palette,
  Cpu,
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  blogCount: number;
}

interface ExploreCategoriesProps {
  categories: Category[];
}

const categoryStyles = [
  {
    icon: Code2,
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    color: "text-blue-600",
    accent: "group-hover:border-blue-300",
  },
  {
    icon: BriefcaseBusiness,
    bg: "bg-orange-50",
    iconBg: "bg-orange-100",
    color: "text-orange-600",
    accent: "group-hover:border-orange-300",
  },
  {
    icon: Heart,
    bg: "bg-rose-50",
    iconBg: "bg-rose-100",
    color: "text-rose-600",
    accent: "group-hover:border-rose-300",
  },
  {
    icon: GraduationCap,
    bg: "bg-violet-50",
    iconBg: "bg-violet-100",
    color: "text-violet-600",
    accent: "group-hover:border-violet-300",
  },
  {
    icon: FlaskConical,
    bg: "bg-emerald-50",
    iconBg: "bg-emerald-100",
    color: "text-emerald-600",
    accent: "group-hover:border-emerald-300",
  },
  {
    icon: Plane,
    bg: "bg-cyan-50",
    iconBg: "bg-cyan-100",
    color: "text-cyan-600",
    accent: "group-hover:border-cyan-300",
  },
  {
    icon: Palette,
    bg: "bg-pink-50",
    iconBg: "bg-pink-100",
    color: "text-pink-600",
    accent: "group-hover:border-pink-300",
  },
  {
    icon: Cpu,
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    color: "text-amber-600",
    accent: "group-hover:border-amber-300",
  },
];

const ExploreCategories = ({ categories }: ExploreCategoriesProps) => {
  if (!categories.length) return null;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />

              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Discover Something New
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Explore{" "}
              <span className="text-emerald-600">Categories</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              Find your interests, discover fresh perspectives,
              and explore ideas from different fields.
            </p>
          </div>

          <Link
            href="/categories"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            All categories

            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.slice(0, 8).map((category, index) => {
            const style = categoryStyles[index % categoryStyles.length];
            const Icon = style.icon;

            return (
              <Link
                key={category.id}
                href={`/categories/${category.slug}`}
                className={`group relative overflow-hidden rounded-2xl border border-gray-100 ${style.bg} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${style.accent}`}
              >
                {/* Decorative circle */}
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/50 transition-transform duration-500 group-hover:scale-150" />

                {/* Icon */}
                <div className="relative mb-6 flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.iconBg} ${style.color} transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-gray-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gray-700"
                  />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-lg font-bold text-gray-900">
                    {category.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
                    {category.description || "Discover interesting stories and ideas."}
                  </p>

                  <div className="mt-5 flex items-center gap-2">
                    <span className={`text-sm font-bold ${style.color}`}>
                      {category.blogCount.toLocaleString()}
                    </span>

                    <span className="text-xs text-gray-500">
                      Published articles
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ExploreCategories;