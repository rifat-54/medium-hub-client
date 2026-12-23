"use client";

import { useEffect, useRef, useState } from "react";
import {
  Users,
  BookOpen,
  FolderOpen,
  MessageCircle,
  Heart,
  ArrowUpRight,
} from "lucide-react";

interface PlatformStatsProps {
  stats: {
    totalWriters: number;
    totalBlogs: number;
    totalCategories: number;
    totalComments: number;
    totalLikes: number;
  };
}

const statsConfig = [
  {
    key: "totalWriters",
    label: "Writers",
    description: "Creative minds sharing ideas",
    icon: Users,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    gradient: "from-blue-500/10 to-cyan-400/5",
    accent: "bg-blue-500",
    numberColor: "text-blue-700",
  },
  {
    key: "totalBlogs",
    label: "Published Articles",
    description: "Stories and ideas to explore",
    icon: BookOpen,
    iconBg: "bg-violet-100",
    iconColor: "text-violet-600",
    gradient: "from-violet-500/10 to-purple-400/5",
    accent: "bg-violet-500",
    numberColor: "text-violet-700",
  },
  {
    key: "totalCategories",
    label: "Categories",
    description: "Topics for every curiosity",
    icon: FolderOpen,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    gradient: "from-amber-500/10 to-orange-400/5",
    accent: "bg-amber-500",
    numberColor: "text-amber-700",
  },
  {
    key: "totalComments",
    label: "Comments",
    description: "Conversations happening",
    icon: MessageCircle,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    gradient: "from-emerald-500/10 to-teal-400/5",
    accent: "bg-emerald-500",
    numberColor: "text-emerald-700",
  },
  {
    key: "totalLikes",
    label: "Likes",
    description: "Appreciation from readers",
    icon: Heart,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
    gradient: "from-rose-500/10 to-pink-400/5",
    accent: "bg-rose-500",
    numberColor: "text-rose-700",
  },
] as const;

const AnimatedNumber = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        const duration = 1200;
        const startTime = performance.now();

        const animate = (time: number) => {
          const progress = Math.min(
            (time - startTime) / duration,
            1
          );

          const eased = 1 - Math.pow(1 - progress, 3);

          setCount(Math.floor(value * eased));

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          }
        };

        frame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.3 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const PlatformStats = ({ stats }: PlatformStatsProps) => {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="mb-4 inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Our Community
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            A Community Built on{" "}
            <span className="text-emerald-600">
              Stories & Ideas
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
            Discover the growing community of writers and readers
            sharing knowledge, experiences, and inspiration on Medium Hub.
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">

          {statsConfig.map((item, index) => {
            const Icon = item.icon;
            const value = stats[item.key];

            return (
              <div
                key={item.key}
                className={`group relative overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br ${item.gradient} p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-gray-200/60 sm:p-7`}
              >
                {/* Decorative circle */}
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/50 transition-transform duration-500 group-hover:scale-150" />

                {/* Top section */}
                <div className="relative flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconBg} shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <Icon
                      size={23}
                      strokeWidth={2}
                      className={item.iconColor}
                    />
                  </div>

                  <span className="text-xs font-bold text-gray-400/70">
                    0{index + 1}
                  </span>
                </div>

                {/* Statistics */}
                <div className="relative mt-8">
                  <h3
                    className={`text-4xl font-extrabold tracking-tight ${item.numberColor}`}
                  >
                    <AnimatedNumber value={value} />
                  </h3>

                  <p className="mt-2 text-base font-bold text-gray-800">
                    {item.label}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {item.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 ${item.accent} transition-all duration-500 group-hover:w-full`}
                />

                {/* Hover arrow */}
                <div className="absolute bottom-6 right-6 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-white/80 opacity-0 shadow-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight
                    size={17}
                    className={item.iconColor}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <p className="mt-12 text-center text-sm text-gray-500">
          Every number represents a story, an idea, or a conversation.
        </p>

      </div>
    </section>
  );
};

export default PlatformStats;