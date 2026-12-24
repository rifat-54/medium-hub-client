"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import { logoutAction } from "@/services/auth/auth.action"
import { toast } from "sonner"


const LogoutButton = () => {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleLogout = () => {
    startTransition(async () => {
      const result = await logoutAction()


// console.log("success fully logout",result)

      if (result.success) {
        // router.replace("/login")
        toast.success("Logout User!")
        router.refresh()
      }
    })
  }

  return (
    <button
      onClick={handleLogout}
      disabled={isPending}
      className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm text-red-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50 dark:hover:bg-red-950/30"
    >
      <LogOut size={16} />
      {isPending ? "Logging out..." : "Logout"}
    </button>
  )
}

export default LogoutButton