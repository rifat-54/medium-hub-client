"use server"

import { cookieUtils } from "@/lib/utils/cookieUtils"
import { decodeToken } from "@/lib/utils/tokenUtils"
import { AuthUser } from "@/types/user"

export const getCurrentUser = async ():Promise<AuthUser | null>  => {
  const accessToken =await cookieUtils.getCookie("access_token")
  console.log("Access Token:", accessToken)
  if (!accessToken) {
    console.log("No access token found.")
    return null
  }

  const user = await decodeToken(accessToken)
  console.log("Decoded User:", user)

  return user as AuthUser
}
