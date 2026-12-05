"use server"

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
