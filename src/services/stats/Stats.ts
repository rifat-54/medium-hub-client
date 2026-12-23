"use server"

import { cookies } from "next/headers"


const API_URL = process.env.BACKEND_URL;

async function getHeaders() {
  const cookieStore = await cookies();

  return {
    "Content-Type": "application/json",
    Cookie: cookieStore.toString(),
  };
}

export const getDashboardStats=async()=>{

    try {
    const response = await fetch(`${API_URL}/user/getstats`, {
      method: "GET",
      headers: await getHeaders(),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch admin stats");
    }

    return result;
  } catch (error) {
    console.error("Fetch admin status Error:", error);

    return {
      success: false,
      message: "Failed to fetch users",
      data: [],
    };
  }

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