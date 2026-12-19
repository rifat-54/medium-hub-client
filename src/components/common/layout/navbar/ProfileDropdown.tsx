  import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import LogoutButton from "../LogoutButton"
import Link from "next/link"
import { ChevronDown, LayoutDashboard, UserRound } from "lucide-react"
import { User } from "@/types/user"


 export const ProfileDropdown = ({user}:{user:User | null}) =>{

    return    (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className="flex items-center gap-2 rounded-full border border-[#E8E6DF] bg-white p-1.5 pr-3 transition-colors hover:bg-[#EEECE5] focus:outline-none dark:border-[#303633] dark:bg-[#202522] dark:hover:bg-[#303633]"
          aria-label="Open profile menu"
        >
          <div className="flex size-8 items-center justify-center rounded-full bg-[#315C50] text-sm font-semibold text-white dark:bg-[#79B5A0] dark:text-[#171A19]">
            {user?.name?.charAt(0).toUpperCase()}
          </div>

          <span className="max-w-[100px] truncate text-sm font-medium text-[#202522] dark:text-[#F2F3EF]">
            {user?.name}
          </span>

          <ChevronDown size={15} className="text-[#656B66] dark:text-[#A4ACA6]" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-56 border-[#E8E6DF] bg-[#F8F7F2] dark:border-[#303633] dark:bg-[#202522]"
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-semibold text-[#202522] dark:text-[#F2F3EF]">
              {user?.name}
            </p>
            <p className="text-xs text-[#656B66] dark:text-[#A4ACA6]">
              My Account
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-[#E8E6DF] dark:bg-[#303633]" />

        <DropdownMenuItem asChild>
          <Link
            href="/dashboard"
            className="flex cursor-pointer items-center gap-2"
          >
            <LayoutDashboard size={16} />
            Dashboard
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            href="/profile"
            className="flex cursor-pointer items-center gap-2"
          >
            <UserRound size={16} />
            My Profile
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator className="bg-[#E8E6DF] dark:bg-[#303633]" />

        <DropdownMenuItem
          asChild
          className="cursor-pointer text-red-500 focus:text-red-600"
        >
          <div>
            <LogoutButton />
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
 }
    
 