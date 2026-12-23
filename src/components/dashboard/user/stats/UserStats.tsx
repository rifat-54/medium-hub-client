import { UserDashboardStats } from "@/types/dashboard";
import {
  BookOpen,
  FileText,
  Archive,
  Heart,
  MessageCircle,
  Bookmark,
} from "lucide-react";



interface Props {
  stats: UserDashboardStats;
}

const UserStats = ({ stats }: Props) => {
  const sections = [
    {
      title: "My Blogs",
      items: [
        {
          label: "Total Blogs",
          value: stats?.blogs?.total,
          icon: BookOpen,
          color: "text-blue-600 bg-blue-100",
        },
        {
          label: "Published",
          value: stats?.blogs?.published,
          icon: FileText,
          color: "text-green-600 bg-green-100",
        },
        {
          label: "Drafts",
          value: stats?.blogs?.draft,
          icon: FileText,
          color: "text-yellow-600 bg-yellow-100",
        },
        {
          label: "Archived",
          value: stats?.blogs?.archived,
          icon: Archive,
          color: "text-gray-600 bg-gray-100",
        },
      ],
    },
    {
      title: "Engagement",
      items: [
        {
          label: "Likes Received",
          value: stats?.engagement?.totalLikes,
          icon: Heart,
          color: "text-pink-600 bg-pink-100",
        },
        {
          label: "Comments Received",
          value: stats?.engagement?.totalCommentsReceived,
          icon: MessageCircle,
          color: "text-purple-600 bg-purple-100",
        },
      ],
    },
    {
      title: "My Activity",
      items: [
        {
          label: "Comments Made",
          value: stats?.activity?.totalCommentsMade,
          icon: MessageCircle,
          color: "text-indigo-600 bg-indigo-100",
        },
        {
          label: "Bookmarks",
          value: stats?.activity?.totalBookmarks,
          icon: Bookmark,
          color: "text-orange-600 bg-orange-100",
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
                  className="rounded-xl border bg-card p-5 shadow-sm transition hover:shadow-md"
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

                    <div className={`rounded-lg p-3 ${item.color}`}>
                      <Icon className="h-6 w-6" />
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

export default UserStats;