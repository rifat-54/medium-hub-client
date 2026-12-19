import { getMe } from "@/services/auth/user.service"
import { redirect } from "next/navigation"
import {
  UserRound,
  Mail,
  ShieldCheck,
  CalendarDays,
  Clock,
  BadgeCheck,
  CircleCheck,
  User as UserIcon,
} from "lucide-react"
import { User } from "@/types/user"

const MyProfile = async ({user}:{user:User}) => {
//   const user = await getMe()

  if (!user) {
    redirect("/login")
  }

  const initials = user.name
    ?.split(" ")
    .map((word: string) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()

  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          My Profile
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage your personal information and account details.
        </p>
      </div>

      {/* Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">

        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500" />

        <div className="px-6 pb-6">

          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

            {/* Avatar and Name */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex size-24 items-center justify-center rounded-2xl border-4 border-white bg-blue-600 text-3xl font-bold text-white shadow-sm dark:border-zinc-950">
                {initials}
              </div>

              <div className="pb-1">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {user.name}
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {user.email}
                </p>
              </div>
            </div>

            {/* Role Badge */}
            <div className="flex items-center gap-2 pb-1">
              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/50 dark:text-blue-400">
                {user.role}
              </span>

              <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700 dark:bg-green-950/40 dark:text-green-400">
                {user.status}
              </span>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-6 border-t border-gray-100 pt-5 dark:border-zinc-800">
            <h3 className="mb-2 text-sm font-semibold text-gray-900 dark:text-white">
              About
            </h3>

            <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
              {user.bio || "No bio added yet."}
            </p>
          </div>
        </div>
      </div>

      {/* Account Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* Account Role */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
              <ShieldCheck size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Account Role</p>
              <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                {user.role === "ADMIN" ? "Administrator" : "Member"}
              </p>
            </div>
          </div>
        </div>

        {/* Account Status */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-green-50 text-green-600 dark:bg-green-950/50 dark:text-green-400">
              <CircleCheck size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Account Status</p>
              <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                {user.status}
              </p>
            </div>
          </div>
        </div>

        {/* Email Verification */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600 dark:bg-purple-950/50 dark:text-purple-400">
              <BadgeCheck size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Email Verification</p>
              <p className="mt-1 text-sm font-semibold text-gray-900 dark:text-white">
                {user.emailVerified ? "Verified" : "Not Verified"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">

        <div className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">
            Personal Information
          </h3>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Your basic account information.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">

          {/* Full Name */}
          <div className="flex items-start gap-3">
            <UserRound size={19} className="mt-0.5 text-gray-400" />

            <div>
              <p className="text-xs text-gray-500">Full Name</p>
              <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                {user.name}
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3">
            <Mail size={19} className="mt-0.5 text-gray-400" />

            <div>
              <p className="text-xs text-gray-500">Email Address</p>
              <p className="mt-1 break-all text-sm font-medium text-gray-900 dark:text-white">
                {user.email}
              </p>
            </div>
          </div>

          {/* Role */}
          <div className="flex items-start gap-3">
            <ShieldCheck size={19} className="mt-0.5 text-gray-400" />

            <div>
              <p className="text-xs text-gray-500">Account Role</p>
              <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                {user.role}
              </p>
            </div>
          </div>

          {/* User ID */}
          <div className="flex items-start gap-3">
            <UserIcon size={19} className="mt-0.5 text-gray-400" />

            <div className="min-w-0">
              <p className="text-xs text-gray-500">User ID</p>
              <p className="mt-1 break-all text-sm font-medium text-gray-900 dark:text-white">
                {user.id}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Information */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">

        <h3 className="text-lg font-bold text-gray-900 dark:text-white">
          Account Information
        </h3>

        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Important dates related to your account.
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">

          <div className="flex items-start gap-3">
            <CalendarDays size={19} className="mt-0.5 text-gray-400" />

            <div>
              <p className="text-xs text-gray-500">Joined On</p>
              <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                {formatDate(user.createdAt)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Clock size={19} className="mt-0.5 text-gray-400" />

            <div>
              <p className="text-xs text-gray-500">Last Updated</p>
              <p className="mt-1 text-sm font-medium text-gray-900 dark:text-white">
                {formatDate(user.updatedAt)}
              </p>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default MyProfile