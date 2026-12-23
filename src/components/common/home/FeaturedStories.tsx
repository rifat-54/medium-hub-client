import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";

interface FeaturedBlog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  publishedAt: string | Date | null;
  author: {
    name: string;
    image: string | null;
  };
  category: {
    name: string;
  } | null;
}

interface FeaturedStoriesProps {
  blogs: FeaturedBlog[];
}

const AuthorInfo = ({ blog }: { blog: FeaturedBlog }) => {
  const formatDate = (date: string | Date | null) => {
    if (!date) return "Recently published";

    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(date));
  };

  return (
    <div className="flex items-center gap-2.5">
      {blog.author.image ? (
        <Image
          src={blog.author.image}
          alt={blog.author.name}
          width={36}
          height={36}
          className="h-9 w-9 shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">
          {blog.author.name.charAt(0).toUpperCase()}
        </div>
      )}

      <div>
        <p className="text-sm font-semibold text-gray-800">
          {blog.author.name}
        </p>

        <p className="text-xs text-gray-500">
          {formatDate(blog.publishedAt)}
        </p>
      </div>
    </div>
  );
};

// Reusable article image
const BlogImage = ({
  blog,
  priority = false,
}: {
  blog: FeaturedBlog;
  priority?: boolean;
}) => {
  return (
    <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
      {blog.coverImage ? (
        <Image
          src={blog.coverImage}
          alt={blog.title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-100 to-teal-50">
          <Sparkles size={40} className="text-emerald-500" />
        </div>
      )}
    </div>
  );
};

// Standard article card
const FeaturedCard = ({
  blog,
  main = false,
}: {
  blog: FeaturedBlog;
  main?: boolean;
}) => {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative">
        <BlogImage blog={blog} priority={main} />

        {main && (
          <span className="absolute left-5 top-5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm">
            Featured Story
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {blog.category && (
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
            {blog.category.name}
          </span>
        )}

        <h3
          className={`mt-3 line-clamp-2 font-bold leading-snug text-gray-900 transition-colors group-hover:text-emerald-700 ${
            main ? "text-xl sm:text-2xl" : "text-lg"
          }`}
        >
          {blog.title}
        </h3>

        <p
          className={`mt-3 text-sm leading-7 text-gray-500 ${
            main ? "line-clamp-3" : "line-clamp-2"
          }`}
        >
          {blog.excerpt}
        </p>

        <div className="mt-6 border-t border-gray-100 pt-5">
          <AuthorInfo blog={blog} />
        </div>
      </div>
    </Link>
  );
};

// Compact horizontal article card
const SmallFeaturedCard = ({ blog }: { blog: FeaturedBlog }) => {
  return (
    <Link
      href={`/blog/${blog.slug}`}
      className="group flex overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative aspect-square w-[38%] shrink-0 overflow-hidden bg-gray-100">
        {blog.coverImage ? (
          <Image
            src={blog.coverImage}
            alt={blog.title}
            fill
            sizes="(max-width: 1024px) 40vw, 20vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-violet-100 to-blue-50">
            <Sparkles size={30} className="text-violet-500" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-center p-4 sm:p-5">
        {blog.category && (
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
            {blog.category.name}
          </span>
        )}

        <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-gray-900 transition-colors group-hover:text-emerald-700">
          {blog.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-xs leading-5 text-gray-500">
          {blog.excerpt}
        </p>

        <div className="mt-4">
          <AuthorInfo blog={blog} />
        </div>
      </div>
    </Link>
  );
};

const FeaturedStories = ({ blogs }: FeaturedStoriesProps) => {
  if (!blogs?.length) return null;

  const featuredBlogs = blogs.slice(0, 3);
  const [mainBlog, ...otherBlogs] = featuredBlogs;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={17} className="text-emerald-600" />

              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                Editor&apos;s Selection
              </span>
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Featured{" "}
              <span className="text-emerald-600">Stories</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
              Discover handpicked stories, fresh perspectives,
              and ideas worth spending your time on.
            </p>
          </div>

          <Link
            href="/explore"
            className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            Explore all stories

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Two Articles: Balanced Layout */}
        {otherBlogs?.length === 1 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <FeaturedCard blog={mainBlog} main />

            <FeaturedCard blog={otherBlogs[0]} />
          </div>
        )}

        {/* Three Articles: Editorial Layout */}
        {otherBlogs?.length >= 2 && (
          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-5">

            {/* Main Article */}
            <div className="lg:col-span-3">
              <FeaturedCard blog={mainBlog} main />
            </div>

            {/* Secondary Articles */}
            <div className="flex flex-col gap-6 lg:col-span-2">
              {otherBlogs.map((blog) => (
                <div key={blog.id} className="flex-1">
                  <SmallFeaturedCard blog={blog} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Single Article */}
        {otherBlogs?.length === 0 && (
          <div className="mx-auto max-w-3xl">
            <FeaturedCard blog={mainBlog} main />
          </div>
        )}

      </div>
    </section>
  );
};

export default FeaturedStories;