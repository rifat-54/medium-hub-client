"use client";

import {
  Users,
  UserCheck,
  UserX,
  BookOpen,
  FileText,
  Archive,
  MessageCircle,
  Heart,
  Bookmark,
  FolderOpen,
} from "lucide-react";

interface AdminStatsProps {
  stats: {
    users: {
      total: number;
      active: number;
      suspended: number;
    };
    blogs: {
      total: number;
      published: number;
      draft: number;
      archived: number;
      rejected: number;
      banned: number;
    };
    engagement: {
      totalComments: number;
      totalLikes: number;
      totalBookmarks: number;
    };
    categories: {
      total: number;
    };
  };
}

const AdminStats = ({ stats }: AdminStatsProps) => {
  const sections = [
    {
      title: "Users Overview",
      items: [
        {
          label: "Total Users",
          value: stats.users.total,
          icon: Users,
          color: "text-blue-600",
          bg: "bg-blue-100",
        },
        {
          label: "Active Users",
          value: stats.users.active,
          icon: UserCheck,
          color: "text-green-600",
          bg: "bg-green-100",
        },
        {
          label: "Suspended Users",
          value: stats.users.suspended,
          icon: UserX,
          color: "text-red-600",
          bg: "bg-red-100",
        },
      ],
    },
    {
      title: "Blogs Overview",
      items: [
        {
          label: "Total Blogs",
          value: stats.blogs.total,
          icon: BookOpen,
          color: "text-blue-600",
          bg: "bg-blue-100",
        },
        {
          label: "Published",
          value: stats.blogs.published,
          icon: FileText,
          color: "text-green-600",
          bg: "bg-green-100",
        },
        {
          label: "Drafts",
          value: stats.blogs.draft,
          icon: FileText,
          color: "text-yellow-600",
          bg: "bg-yellow-100",
        },
        {
          label: "Archived",
          value: stats.blogs.archived,
          icon: Archive,
          color: "text-gray-600",
          bg: "bg-gray-100",
        },
        {
          label: "Rejected",
          value: stats.blogs.rejected,
          icon: FileText,
          color: "text-orange-600",
          bg: "bg-orange-100",
        },
        {
          label: "Banned",
          value: stats.blogs.banned,
          icon: FileText,
          color: "text-red-600",
          bg: "bg-red-100",
        },
      ],
    },
    {
      title: "Engagement Overview",
      items: [
        {
          label: "Comments",
          value: stats.engagement.totalComments,
          icon: MessageCircle,
          color: "text-purple-600",
          bg: "bg-purple-100",
        },
        {
          label: "Likes",
          value: stats.engagement.totalLikes,
          icon: Heart,
          color: "text-pink-600",
          bg: "bg-pink-100",
        },
        {
          label: "Bookmarks",
          value: stats.engagement.totalBookmarks,
          icon: Bookmark,
          color: "text-indigo-600",
          bg: "bg-indigo-100",
        },
      ],
    },
    {
      title: "Categories Overview",
      items: [
        {
          label: "Total Categories",
          value: stats.categories.total,
          icon: FolderOpen,
          color: "text-cyan-600",
          bg: "bg-cyan-100",
        },
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {sections.map((section) => (
        <section key={section.title}>
          <h2 className="mb-4 text-lg font-semibold">
            {section.title}
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {section.items.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {item.label}
                      </p>

                      <h3 className="mt-2 text-2xl font-bold">
                        {item.value.toLocaleString()}
                      </h3>
                    </div>

                    <div className={`rounded-lg p-3 ${item.bg}`}>
                      <Icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

export default AdminStats;