"use server"

import { cookieUtils } from "@/lib/utils/cookieUtils"
import { decodeToken } from "@/lib/utils/tokenUtils"
import { AuthUser } from "@/types/user"
import { cookies } from "next/headers"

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


const API_URL = process.env.BACKEND_URL;

async function getHeaders() {
  const cookieStore = await cookies();

  return {
    "Content-Type": "application/json",
    Cookie: cookieStore.toString(),
  };
}

// Get all users
export async function getMe() {
  try {
    const response = await fetch(`${API_URL}/user/me`, {
      method: "GET",
      headers: await getHeaders(),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch user");
    }

    return result;
  } catch (error) {
    console.error("Get All Users Error:", error);

    return {
      success: false,
      message: "Error: Failed to fetch user",
      data: null,
    };
  }
}
