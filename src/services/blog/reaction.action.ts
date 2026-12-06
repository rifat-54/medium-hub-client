"use server"

import { cookieUtils } from "@/lib/utils/cookieUtils";
import { cookies } from "next/headers";

export async function reactToBlog(
data: { blogId: string; reaction: "LIKE" | "DISLIKE" }
) {
  const cookieStore = cookies()

    const sessionToken =await cookieUtils.getCookie("better-auth.session_token")
    const accessToken =await cookieUtils.getCookie("access_token")

    console.log("Session Token:", sessionToken)
    console.log("Access Token:", accessToken)

  try {
    const response = await fetch(
      `${process.env.BACKEND_URL}/reaction`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Cookie:(await cookieStore).toString()
        //  ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        //  ...(sessionToken ? { "better-auth.session_token": `${sessionToken}` } : {}),
        },
        body: JSON.stringify(data),
      }
    )

    console.log("Reaction response status:", response)

    if (!response.ok) {
      const errorData = await response.json()
      return {
        success: false,
        message: errorData.message || "Failed to react to blog",
      }
    }
    const result = await response.json()
    return {
      success: true,
      data: result,
    }

  } catch (error) {
    console.error("Error reacting to blog:", error)
    return {
      success: false,
      message: "Failed to react to blog",
    }
  }
}
