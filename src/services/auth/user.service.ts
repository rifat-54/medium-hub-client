"use server"

import { cookieUtils } from "@/lib/utils/cookieUtils"
import { decodeToken } from "@/lib/utils/tokenUtils"

export const getUser = async () => {
  const accessToken =await cookieUtils.getCookie("access_token")
  console.log("Access Token:", accessToken)
  if (!accessToken) {
    console.log("No access token found.")
    return null
  }

  const user = await decodeToken(accessToken)
  console.log("Decoded User:", user)

  return user
}
