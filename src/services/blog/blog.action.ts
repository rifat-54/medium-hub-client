"use server"
import type { CreateBlogPayload, Category, Blog, BlogStatus } from "@/types/blog"
import { cookies } from "next/headers";

export async function getAllBlogs() {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/blog`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
     next:{
      revalidate:60
     }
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

export async function getFeaturedBlogs() {
  try {
    const response = await fetch(`${process.env.BACKEND_URL}/blog/freture-blog`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      next:{
        revalidate:60
      }
    })
    const blogs = await response.json()
    return {
      success: true,
      data: blogs.data,
    }
  } catch (error) {
    console.error("Error fetching feature blogs:", error)
    return {
      success: false,
      message: "Failed to fetch freatue blogs",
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


export async function getMyBlogs() {
  try {
    const cookieStore = await cookies()

    const response = await fetch(`${API_URL}/blog/my-blogs`, {
      method: "GET",
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    })

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to fetch your blogs.",
        data: [],
      }
    }

    return result

  } catch (error) {
    console.error("Get My Blogs Error:", error)

    return {
      success: false,
      message: "Something went wrong while fetching your blogs.",
      data: [],
    }
  }
}


export async function getMyBlogById(id: string) {
  try {
        const response = await fetch(`${process.env.BACKEND_URL}/blog/id/${id}`, {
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
    console.error("Get Blog Error:", error)

    return {
      success: false,
      message: "Failed to fetch blog",
      data: null,
    }
  }
}


export async function updateBlog(
  id: string,
  payload: Partial<CreateBlogPayload>
) {
  try {
    const cookieStore = await cookies()

    const response = await fetch(
      `${API_URL}/blog/update/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Cookie: cookieStore.toString(),
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      }
    )

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to update blog",
      }
    }

    return result
  } catch (error) {
    console.error("Update Blog Error:", error)

    return {
      success: false,
      message: "Something went wrong while updating the blog",
    }
  }
}


export async function getAllBlogsForAdmin() {
  try {
    const cookieStore = await cookies()

    const response = await fetch(`${API_URL}/blog/all-blogs`, {
      method: "GET",
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    })

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to fetch blogs",
        data: [],
      }
    }

    return result

  } catch (error) {
    console.error("Get All Blogs Error:", error)

    return {
      success: false,
      message: "Something went wrong while fetching blogs",
      data: [],
    }
  }
}


export async function updateBlogStatus(
  id: string,
  status: BlogStatus
) {
  try {
    const cookieStore = await cookies()

    const response = await fetch(
      `${API_URL}/blog/update-status/${id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Cookie: cookieStore.toString(),
        },
        body: JSON.stringify({ status }),
        cache: "no-store",
      }
    )

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to update blog status",
      }
    }

    return result

  } catch (error) {
    console.error("Update Blog Status Error:", error)

    return {
      success: false,
      message: "Something went wrong while updating blog status",
    }
  }
}