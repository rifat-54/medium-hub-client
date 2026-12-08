"use server"
import { CreateBlogPayload, Category } from "@/types/blog";
import { cookies } from "next/headers";

export async function getAllBlogs() {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/blog`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })
    const blogs = await response.json()
    return {
      success: true,
      data: blogs.data,
    }
  } catch (error) {
    console.error("Error fetching blogs:", error)
    return {
      success: false,
      message: "Failed to fetch blogs",
    }
  }
}

export async function getBlogBySlug(slug: string) {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/blog/id/${slug}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })
    const blog = await response.json()

    return {
      success: true,
      data: blog.data,
    }
  } catch (error) {
    console.error("Error fetching blog:", error)
    return {
      success: false,
      message: "Failed to fetch blog",
    }
  }
}



const API_URL = process.env.BACKEND_URL;

export async function createBlog(data: CreateBlogPayload) {
  const cookieStore = cookies()
  const response = await fetch(`${API_URL}/blog/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Cookie: (await cookieStore).toString(),
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  console.log("result: > ",result)

  if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to react to blog",
      }
  }

  return result;
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/category`, {
    credentials: "include",
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch categories");
  }

  return result.data;
}