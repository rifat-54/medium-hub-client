"use client";

import { useRouter } from "next/navigation";

import { toast } from "sonner";


import { Category, CreateBlogPayload } from "@/types/blog";
import CreateBlogForm, { CreateBlogInput } from "./CreateBlogForm";
import { createBlog, getCategories } from "@/services/blog/blog.action";
import { useEffect, useState } from "react";

export default function CreateBlogPage() {

  const [categories, setCategories] = useState<Category[]>([]);

  const router = useRouter();

  useEffect( () => {
    // Fetch categories
    const fetchCategories = async () => {
      try {
        const category = await getCategories();
        setCategories(category);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const handleCreateBlog = async (values: CreateBlogInput) => {
    try {
      const payload: CreateBlogPayload = {
        title: values.title,
        excerpt: values.excerpt,
        content: values.content,
        coverImage: values.coverImage || null,
        categoryId: values.categoryId || null,
        status: values.status,
        isFeatured: values.isFeatured,
      };

      // console.log("Payload for creating blog:", payload);

      const response = await createBlog(payload);
      // console.log("Create blog response   >:", response);

      if (!response.success) {
        toast.error(response.message || "Failed to create blog");
        return;
      }

      if (response.success) {
        toast.success("Blog created successfully!");

        // router.push("/dashboard/blogs");

        router.refresh();
      }
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong";

      toast.error(message);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-6">

      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Create Blog
        </h1>

        <p className="mt-2 text-muted-foreground">
          Create and publish a new blog post.
        </p>
      </div>

      <CreateBlogForm onSubmit={handleCreateBlog} />

    </div>
  );
}