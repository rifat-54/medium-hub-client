import DashboardShell from "@/components/dashboard/dashboard-shell"



export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
//   const user = await getCurrentUser()
const user = {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "ADMIN",
}

  if (!user) {
    // Redirect unauthenticated users to login.
  }

  const role = user.role as "USER" | "ADMIN"

  return (
    <DashboardShell role={role}>
      {children}
    </DashboardShell>
  )
}