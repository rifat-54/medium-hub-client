"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

import { User, UserStatus } from "@/types/user";

const API_URL = process.env.BACKEND_URL;

async function getHeaders() {
  const cookieStore = await cookies();

  return {
    "Content-Type": "application/json",
    Cookie: cookieStore.toString(),
  };
}

// Get all users
export async function getAllUsers() {
  try {
    const response = await fetch(`${API_URL}/user/all-users`, {
      method: "GET",
      headers: await getHeaders(),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch users");
    }

    return result;
  } catch (error) {
    console.error("Get All Users Error:", error);

    return {
      success: false,
      message: "Failed to fetch users",
      data: [],
    };
  }
}

// Update user status
export async function updateUserStatus(payload: { userId: string; status: UserStatus })
{
  try {
    const response = await fetch(
      `${API_URL}/user/update-status`,
      {
        method: "PATCH",
        headers: await getHeaders(),
        body: JSON.stringify(payload),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to update user status",
      };
    }

    revalidatePath("/admin/dashboard/all-users");

    return result;
  } catch (error) {
    console.error("Update User Status Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
}