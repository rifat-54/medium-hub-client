"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  Mail,
  CalendarDays,
  Loader2,
  X,
  AlertTriangle,
  CheckCircle,
  Ban,
} from "lucide-react";

import { toast } from "sonner";

import { User, UserStatus } from "@/types/user";

import { updateUserStatus } from "@/services/user/user.action";


interface AllUsersProps {
  users: User[];
}

type StatusFilter = "ALL" | UserStatus;

export default function AllUsers({ users }: AllUsersProps) {
  const router = useRouter();

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("ALL");

  const [isPending, startTransition] = useTransition();

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [newStatus, setNewStatus] = useState<UserStatus | null>(null);

  // Search and filter
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "ALL" || user.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [users, search, statusFilter]);

  // Statistics
  const activeCount = users.filter(
    (user) => user.status === "ACTIVE"
  ).length;

  const suspendedCount = users.filter(
    (user) => user.status === "SUSPENDED"
  ).length;

  const adminCount = users.filter(
    (user) => user.role === "ADMIN"
  ).length;

  // Open status confirmation dialog
  const handleStatusClick = (
    user: User,
    status: UserStatus
  ) => {
    if (user.status === status) return;

    setSelectedUser(user);
    setNewStatus(status);
  };

  // Update user status
  const confirmStatusChange = () => {
    if (!selectedUser || !newStatus) return;

    startTransition(async () => {
      try {
        const result = await updateUserStatus(
          {userId: selectedUser.id, status: newStatus}
        );

        if (!result.success) {
          toast.error(
            result.message || "Failed to update user status"
          );
          return;
        }

        toast.success(
          `User ${newStatus === "ACTIVE" ? "activated" : "suspended"} successfully`
        );

        setSelectedUser(null);
        setNewStatus(null);

        router.refresh();
      } catch (error) {
        console.error("Update User Status Error:", error);
        toast.error("Something went wrong");
      }
    });
  };

  // Close confirmation dialog
  const closeDialog = () => {
    if (isPending) return;

    setSelectedUser(null);
    setNewStatus(null);
  };

  return (
    <div className="space-y-7">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          User Management
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Manage users, monitor accounts and control user access.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Users"
          value={users.length}
          icon={<Users size={22} />}
        />

        <StatCard
          title="Active Users"
          value={activeCount}
          icon={<UserCheck size={22} />}
        />

        <StatCard
          title="Suspended Users"
          value={suspendedCount}
          icon={<UserX size={22} />}
        />

        <StatCard
          title="Administrators"
          value={adminCount}
          icon={<ShieldCheck size={22} />}
        />

      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-4 rounded-xl border bg-white p-4 dark:bg-zinc-900 sm:flex-row">

        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full rounded-lg border bg-transparent py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value as StatusFilter)
          }
          className="rounded-lg border bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500 sm:w-48"
        >
          <option value="ALL">All Statuses</option>
          <option value="ACTIVE">Active</option>
          <option value="SUSPENDED">Suspended</option>
        </select>

      </div>

      {/* Users Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm dark:bg-zinc-900">

        <div className="flex items-center justify-between border-b p-5 dark:border-zinc-800">
          <div>
            <h2 className="font-semibold">All Users</h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Manage registered platform users.
            </p>
          </div>

          <span className="text-sm text-muted-foreground">
            {filteredUsers.length} users
          </span>
        </div>

        {filteredUsers.length === 0 ? (
          <div className="py-16 text-center">
            <Users
              size={40}
              className="mx-auto text-muted-foreground"
            />

            <h3 className="mt-4 font-semibold">
              No users found
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Try changing your search or filter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1050px] text-left">

              <thead className="border-b bg-gray-50 dark:bg-zinc-800/70">
                <tr>
                  {[
                    "User",
                    "Role",
                    "Email Verification",
                    "Status",
                    "Joined",
                    "Actions"
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y dark:divide-zinc-800">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="transition hover:bg-gray-50 dark:hover:bg-zinc-800/50"
                  >

                    {/* User */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-sm font-bold text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                          {user.image ? (
                            <img
                              src={user.image}
                              alt={user.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            user.name.charAt(0).toUpperCase()
                          )}
                        </div>

                        <div>
                          <p className="text-sm font-semibold">
                            {user.name}
                          </p>

                          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                            <Mail size={12} />
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Role */}
                    <td className="px-5 py-5">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          user.role === "ADMIN"
                            ? "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300"
                            : "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>

                    {/* Email Verification */}
                    <td className="px-5 py-5">
                      {user.emailVerified ? (
                        <span className="flex items-center gap-2 text-xs font-medium text-green-600">
                          <CheckCircle size={15} />
                          Verified
                        </span>
                      ) : (
                        <span className="text-xs font-medium text-yellow-600">
                          Not verified
                        </span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-5">
                      <StatusBadge status={user.status} />
                    </td>

                    {/* Joined */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <CalendarDays size={15} />

                        {new Date(user.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </div>
                    </td>  

                    {/* Actions */}
                    <td className="px-5 py-5">
                      <button
                        onClick={() =>
                          handleStatusClick(
                            user,
                            user.status === "ACTIVE"
                              ? "SUSPENDED"
                              : "ACTIVE"
                          )
                        }
                        disabled={isPending || user.isDeleted}
                        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                          user.status === "ACTIVE"
                            ? "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950 dark:hover:bg-red-900"
                            : "bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-950 dark:hover:bg-green-900"
                        }`}
                      >
                        {user.status === "ACTIVE" ? (
                          <>
                            <Ban size={14} />
                            Suspend
                          </>
                        ) : (
                          <>
                            <CheckCircle size={14} />
                            Activate
                          </>
                        )}
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

      {/* Status Confirmation Dialog */}
      {selectedUser && newStatus && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4">

          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="status-dialog-title"
            className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
          >

            <div className="flex items-start gap-4">

              <div
                className={`rounded-full p-3 ${
                  newStatus === "SUSPENDED"
                    ? "bg-red-100 text-red-600 dark:bg-red-950"
                    : "bg-green-100 text-green-600 dark:bg-green-950"
                }`}
              >
                <AlertTriangle size={24} />
              </div>

              <div>
                <h2
                  id="status-dialog-title"
                  className="text-lg font-bold"
                >
                  {newStatus === "SUSPENDED"
                    ? "Suspend User?"
                    : "Activate User?"}
                </h2>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Are you sure you want to{" "}
                  {newStatus === "SUSPENDED"
                    ? "suspend"
                    : "activate"}{" "}
                  <span className="font-semibold text-foreground">
                    {selectedUser.name}
                  </span>
                  ?
                </p>
              </div>

            </div>

            <div className="mt-7 flex justify-end gap-3">

              <button
                type="button"
                onClick={closeDialog}
                disabled={isPending}
                className="rounded-lg border px-5 py-2.5 text-sm font-medium transition hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmStatusChange}
                disabled={isPending}
                className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium text-white disabled:opacity-50 ${
                  newStatus === "SUSPENDED"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {isPending && (
                  <Loader2 size={16} className="animate-spin" />
                )}

                {newStatus === "SUSPENDED"
                  ? "Suspend User"
                  : "Activate User"}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

// Statistics Card
function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm dark:bg-zinc-900">
      <div>
        <p className="text-sm text-muted-foreground">{title}</p>

        <h3 className="mt-2 text-2xl font-bold">{value}</h3>
      </div>

      <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-950">
        {icon}
      </div>
    </div>
  );
}

// Status Badge
function StatusBadge({ status }: { status: UserStatus }) {
  const styles: Record<UserStatus, string> = {
    ACTIVE: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
    SUSPENDED: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
  };

  return (
    <span
      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}