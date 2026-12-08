"use client";

import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { ImagePlus, Loader2 } from "lucide-react";

import BlogEditor from "./BlogEditor";



import { Category } from "@/types/blog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { getCategories } from "@/services/blog/blog.action";
import Image from "next/image";

const blogSchema = z.object({
  title: z.string().min(5, "Title must contain at least 5 characters"),

//   slug: z.string().min(3, "Slug is required"),

  excerpt: z.string().min(20, "Excerpt must contain at least 20 characters"),

  content: z.string().refine(
    (value) => value.replace(/<[^>]*>/g, "").trim().length > 0,
    "Blog content is required"
  ),

  coverImage: z.string(),

  categoryId: z.string(),

  status: z.enum(["DRAFT", "PUBLISHED"]),

  isFeatured: z.boolean(),
});

export type CreateBlogInput = z.infer<typeof blogSchema>;

interface CreateBlogFormProps {
  onSubmit: (values: CreateBlogInput) => Promise<void>;
}

export default function CreateBlogForm({
  onSubmit,
}: CreateBlogFormProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateBlogInput>({
    resolver: zodResolver(blogSchema),

    defaultValues: {
      title: "",
      excerpt: "",
      content: "",
      coverImage: "",
      categoryId: "",
      status: "DRAFT",
      isFeatured: false,
    },
  });

  const content = watch("content");
  const coverImage = watch("coverImage");

  // Fetch categories
  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Category error:", error);
      } finally {
        setCategoryLoading(false);
      }
    }

    fetchCategories();
  }, []);





  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">

      {/* Blog Information */}
      <section className="space-y-6 rounded-xl border p-6">

        <div>
          <h2 className="text-xl font-semibold">
            Blog Information
          </h2>

          <p className="text-sm text-muted-foreground">
            Add the basic information about your blog.
          </p>
        </div>

        {/* Title */}
        <div className="space-y-2">
          <Label>Blog Title *</Label>

          <Input
            placeholder="Enter your blog title"
            {...register("title")}
          />

          {errors.title && (
            <p className="text-sm text-red-500">
              {errors.title.message}
            </p>
          )}
        </div>



        {/* Excerpt */}
        <div className="space-y-2">
          <Label>Short Description</Label>

          <Textarea
            placeholder="Write a short description of your blog..."
            rows={4}
            {...register("excerpt")}
          />

          {errors.excerpt && (
            <p className="text-sm text-red-500">
              {errors.excerpt.message}
            </p>
          )}
        </div>

        {/* Cover Image */}
        <div className="space-y-2">
          <Label>Cover Image URL</Label>

          <Input
            placeholder="https://example.com/image.jpg"
            {...register("coverImage")}
          />

          {/* {coverImage && (
            <div className="mt-3 overflow-hidden rounded-lg border">
              <Image
                width={800}
                height={800}
                src={coverImage}
                alt="Blog cover preview"
                className="h-48 w-full object-cover"
              />
            </div>
          )} */}
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label>Category</Label>

          <select
            {...register("categoryId")}
            disabled={categoryLoading}
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          >
            <option value="">
              {categoryLoading
                ? "Loading categories..."
                : "Select category"}
            </option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

      </section>

      {/* Blog Content */}
      <section className="space-y-5 rounded-xl border p-6">

        {/* Blog Content */}
<div className="space-y-2">
  <Label>Blog Content *</Label>

  <Textarea
    placeholder="Write your blog content here..."
    rows={20}
    className="min-h-[200px] resize-y"
    {...register("content")}
  />

  {errors.content && (
    <p className="text-sm text-red-500">
      {errors.content.message}
    </p>
  )}
</div>

      </section>

      {/* Publishing Settings */}
      <section className="space-y-6 rounded-xl border p-6">

        <div>
          <h2 className="text-xl font-semibold">
            Publishing Settings
          </h2>

          <p className="text-sm text-muted-foreground">
            Configure your blog publishing options.
          </p>
        </div>

        {/* Status */}
        <div className="space-y-2">
          <Label>Status</Label>

          <select
            {...register("status")}
            className="h-10 w-full rounded-md border bg-background px-3 text-sm"
          >
            <option value="DRAFT">Draft</option>
            <option value="PUBLISHED">Published</option>
          </select>
        </div>

        {/* Featured */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="isFeatured"
            {...register("isFeatured")}
            className="size-4"
          />

          <Label htmlFor="isFeatured">
            Mark as Featured Blog
          </Label>
        </div>

      </section>

      {/* Submit */}
      <div className="flex justify-end gap-3">

        <Button
          type="submit"
          disabled={isSubmitting}
          className="min-w-36"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Creating...
            </>
          ) : (
            "Create Blog"
          )}
        </Button>

      </div>

    </form>
  );
}