"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const API_URL = process.env.BACKEND_URL;

interface CategoryPayload {
  name: string;
  description?: string;
}

// Common headers
async function getHeaders() {
  const cookieStore = await cookies();

  return {
    "Content-Type": "application/json",
    Cookie: cookieStore.toString(),
  };
}

// Get all categories
export async function getAllCategories() {
  try {
    const response = await fetch(`${API_URL}/category`, {
      headers: await getHeaders(),
      next:{
        revalidate:60
      }
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch categories");
    }

    return result;
  } catch (error) {
    console.error("Get Categories Error:", error);

    return {
      success: false,
      message: "Failed to fetch categories",
      data: [],
    };
  }
}


import { Category } from "@/types/category";

interface CategoryResponse {
    success: boolean;
    message?: string;
    data: Category[];
}

export const getAllCategoryWithSearchFeature = async (
    search = ""
): Promise<CategoryResponse> => {

    try {
        const params = new URLSearchParams();

        if (search.trim()) {
            params.append("search", search.trim());
        }

        const response = await fetch(
            `${process.env.BACKEND_URL}/category/all?${params.toString()}`,
            {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
                next: {
                    revalidate: 60,
                },
            }
        );

        if (!response.ok) {
            throw new Error("Failed to fetch categories");
        }

        const result: CategoryResponse = await response.json();

        return result;

    } catch (error) {
        console.error("Category fetching error:", error);

        return {
            success: false,
            data: [],
            message: "Failed to fetch categories",
        };
    }
};

// Create category
export async function createCategory(payload: CategoryPayload) {
  try {
    const response = await fetch(`${API_URL}/category`, {
      method: "POST",
      headers: await getHeaders(),
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to create category",
      };
    }

    revalidatePath("/admin/dashboard/categories");

    return result;
  } catch (error) {
    console.error("Create Category Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
}

// Update category
export async function updateCategory(
  id: string,
  payload: CategoryPayload
) {
  try {
    const response = await fetch(`${API_URL}/category/${id}`, {
      method: "PATCH",
      headers: await getHeaders(),
      body: JSON.stringify(payload),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to update category",
      };
    }

    revalidatePath("/admin/dashboard/categories");

    return result;
  } catch (error) {
    console.error("Update Category Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
}

// Delete category
export async function deleteCategory(id: string) {
  try {
    const response = await fetch(`${API_URL}/category/${id}`, {
      method: "DELETE",
      headers: await getHeaders(),
    });

    const result = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: result.message || "Failed to delete category",
      };
    }

    revalidatePath("/admin/dashboard/categories");

    return result;
  } catch (error) {
    console.error("Delete Category Error:", error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
}