export const dynamic = "force-dynamic";
import DashboardShell from "@/components/dashboard/dashboard-shell"
import { getMe } from "@/services/auth/user.service"

import { redirect } from "next/navigation"



export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // const user= await getCurrentUser()
  const user= await getMe()

  // console.log("Current User:", user)

// const user = {
//     id: "1",
//     name: "John Doe",
//     email: "john.doe@example.com",
//     role: "ADMIN",
// }

  if (!user) {
     redirect("/login")
  }

  const role = user?.role as "USER" | "ADMIN"

  return (
    <DashboardShell user={user}>
      {children}
    </DashboardShell>
  )
}