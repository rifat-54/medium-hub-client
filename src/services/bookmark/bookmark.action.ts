"use server"

import { cookies } from "next/headers"

const API_URL = process.env.BACKEND_URL

export async function getMyBookmarks() {
  try {
    const cookieStore = await cookies()

    const response = await fetch(`${API_URL}/bookmark`, {
      method: "GET",
      headers: {
        Cookie: cookieStore.toString(),
      },
      next:{
        revalidate:60
      }
    })

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to fetch bookmarks",
        data: [],
      }
    }

    return result

  } catch (error) {
    console.error("Get My Bookmarks Error:", error)

    return {
      success: false,
      message: "Something went wrong while fetching bookmarks",
      data: [],
    }
  }
}


export async function bookmarkBlog({blogId}: {blogId: string}) {
  try {
    const cookieStore = await cookies()

    const response = await fetch(`${API_URL}/bookmark`, {
      method: "POST",
      headers: {
        Cookie: cookieStore.toString(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ blogId }),
      cache: "no-store",
    })

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to remove bookmark",
      }
    }

    return result

  } catch (error) {
    console.error("Remove Bookmark Error:", error)

    return {
      success: false,
      message: "Something went wrong while removing bookmark",
    }
  }
}