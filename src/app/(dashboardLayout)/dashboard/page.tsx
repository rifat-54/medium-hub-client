import {
  FileText,
  Heart,
  Users,
  Folder,
  TrendingUp,
} from "lucide-react"

const stats = [
  {
    title: "Total Blogs",
    value: "120",
    icon: FileText,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Reactions",
    value: "850",
    icon: Heart,
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "Total Users",
    value: "245",
    icon: Users,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Categories",
    value: "18",
    icon: Folder,
    color: "bg-orange-100 text-orange-600",
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-bold">
          Welcome back!
        </h2>

        <p className="mt-2 text-gray-500">
          Here&apos;s what&apos;s happening with your Medium Hub.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <div
              key={stat.title}
              className="rounded-xl border bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold">
                    {stat.value}
                  </h3>
                </div>

                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={25} />
                </div>

              </div>

              <div className="mt-5 flex items-center gap-2 text-sm text-green-600">
                <TrendingUp size={16} />
                <span>Platform statistics</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="rounded-xl border bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h3 className="text-lg font-semibold">
          Recent Activity
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Your recent activities will appear here.
        </p>
      </div>

    </div>
  )
}