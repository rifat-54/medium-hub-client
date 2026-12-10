"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Folder,
  Loader2,
  X,
  AlertTriangle,
} from "lucide-react";

import { toast } from "sonner";

import { Category } from "@/types/blog";

import {
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/services/category/category.action";

interface AllCategoriesProps {
  categories: Category[];
}

interface CategoryForm {
  name: string;
  description: string;
}

const initialForm: CategoryForm = {
  name: "",
  description: "",
};

export default function AllCategories({
  categories,
}: AllCategoriesProps) {
  const router = useRouter();

  const [search, setSearch] = useState("");

  // Create / Edit modal
  const [isOpen, setIsOpen] = useState(false);

  // Delete confirmation dialog
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(
    null
  );

  const [editingCategory, setEditingCategory] =
    useState<Category | null>(null);

  const [form, setForm] = useState<CategoryForm>(initialForm);

  const [isPending, startTransition] = useTransition();

  // Search categories
  const filteredCategories = useMemo(() => {
    return categories.filter((category) =>
      category.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [categories, search]);

  // Open create modal
  const handleCreate = () => {
    setEditingCategory(null);
    setForm(initialForm);
    setIsOpen(true);
  };

  // Open edit modal
  const handleEdit = (category: Category) => {
    setEditingCategory(category);

    setForm({
      name: category.name,
      description: category.description || "",
    });

    setIsOpen(true);
  };

  // Close form modal
  const closeForm = () => {
    if (isPending) return;

    setIsOpen(false);
    setEditingCategory(null);
    setForm(initialForm);
  };

  // Create / Update category
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = form.name.trim();
    const description = form.description.trim();

    if (!name) {
      toast.error("Category name is required");
      return;
    }

    startTransition(async () => {
      try {
        const payload = {
          name,
          ...(description ? { description } : {}),
        };

        const result = editingCategory
          ? await updateCategory(editingCategory.id, payload)
          : await createCategory(payload);

        if (!result.success) {
          toast.error(result.message || "Operation failed");
          return;
        }

        toast.success(
          editingCategory
            ? "Category updated successfully"
            : "Category created successfully"
        );

        setIsOpen(false);
        setEditingCategory(null);
        setForm(initialForm);

        router.refresh();
      } catch (error) {
        console.error("Category Submit Error:", error);
        toast.error("Something went wrong");
      }
    });
  };

  // Open delete confirmation
  const handleDeleteClick = (category: Category) => {
    setDeleteTarget(category);
  };

  // Confirm delete
  const confirmDelete = () => {
    if (!deleteTarget) return;

    startTransition(async () => {
      try {
        const result = await deleteCategory(deleteTarget.id);

        if (!result.success) {
          toast.error(result.message || "Failed to delete category");
          return;
        }

        toast.success("Category deleted successfully");

        setDeleteTarget(null);

        router.refresh();
      } catch (error) {
        console.error("Delete Category Error:", error);
        toast.error("Something went wrong");
      }
    });
  };

  return (
    <div className="space-y-7">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            Categories
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Create, update and manage blog categories.
          </p>
        </div>

        <button
          onClick={handleCreate}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm dark:bg-zinc-900">
          <div>
            <p className="text-sm text-muted-foreground">
              Total Categories
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              {categories.length}
            </h3>
          </div>

          <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-950">
            <Folder size={24} />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border bg-white p-5 shadow-sm dark:bg-zinc-900">
          <div>
            <p className="text-sm text-muted-foreground">
              Search Results
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              {filteredCategories.length}
            </h3>
          </div>

          <div className="rounded-xl bg-green-50 p-3 text-green-600 dark:bg-green-950">
            <Search size={24} />
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="relative rounded-xl border bg-white p-4 dark:bg-zinc-900">
        <Search
          size={18}
          className="absolute left-7 top-1/2 -translate-y-1/2 text-muted-foreground"
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search categories..."
          className="w-full rounded-lg border bg-transparent py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
        />
      </div>

      {/* Category Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm dark:bg-zinc-900">

        <div className="border-b p-5 dark:border-zinc-800">
          <h2 className="font-semibold">
            Category Management
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {filteredCategories.length} categories found
          </p>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="py-16 text-center">
            <Folder
              size={40}
              className="mx-auto text-muted-foreground"
            />

            <h3 className="mt-4 font-semibold">
              No categories found
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Try another search or create a new category.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">

              <thead className="border-b bg-gray-50 dark:bg-zinc-800/70">
                <tr>
                  {[
                    "Category",
                    "Slug",
                    "Description",
                    "Actions",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y dark:divide-zinc-800">
                {filteredCategories.map((category) => (
                  <tr
                    key={category.id}
                    className="transition hover:bg-gray-50 dark:hover:bg-zinc-800/50"
                  >

                    {/* Category */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-950">
                          <Folder size={18} />
                        </div>

                        <span className="text-sm font-semibold">
                          {category.name}
                        </span>
                      </div>
                    </td>

                    {/* Slug */}
                    <td className="px-5 py-5">
                      <span className="rounded-md bg-gray-100 px-3 py-1.5 text-xs text-gray-600 dark:bg-zinc-800 dark:text-gray-300">
                        {category.slug}
                      </span>
                    </td>

                    {/* Description */}
                    <td className="max-w-xs px-5 py-5">
                      <p className="line-clamp-2 text-sm text-muted-foreground">
                        {category.description || "No description"}
                      </p>
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2">

                        <button
                          onClick={() => handleEdit(category)}
                          disabled={isPending}
                          title="Edit category"
                          className="rounded-lg border p-2 text-blue-600 transition hover:bg-blue-50 disabled:opacity-50 dark:hover:bg-blue-950"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => handleDeleteClick(category)}
                          disabled={isPending}
                          title="Delete category"
                          className="rounded-lg border p-2 text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:hover:bg-red-950"
                        >
                          <Trash2 size={16} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-lg rounded-2xl border bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  {editingCategory ? "Edit Category" : "Create Category"}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {editingCategory
                    ? "Update category information."
                    : "Add a new category to Medium Hub."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeForm}
                disabled={isPending}
                className="rounded-lg p-2 transition hover:bg-gray-100 dark:hover:bg-zinc-800"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Category Name
                </label>

                <input
                  type="text"
                  required
                  autoFocus
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  placeholder="Technology"
                  className="w-full rounded-lg border bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description (Optional)
                </label>

                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Write a short category description..."
                  className="w-full resize-none rounded-lg border bg-transparent px-4 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <p className="text-xs text-muted-foreground">
                The category slug will be generated automatically.
              </p>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-2">

                <button
                  type="button"
                  onClick={closeForm}
                  disabled={isPending}
                  className="rounded-lg border px-5 py-2.5 text-sm font-medium transition hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-zinc-800"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
                >
                  {isPending && (
                    <Loader2 size={16} className="animate-spin" />
                  )}

                  {editingCategory
                    ? "Update Category"
                    : "Create Category"}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4">

          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-category-title"
            className="w-full max-w-md rounded-2xl border bg-white p-6 shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
          >

            <div className="flex items-start gap-4">

              <div className="rounded-full bg-red-100 p-3 text-red-600 dark:bg-red-950">
                <AlertTriangle size={24} />
              </div>

              <div>
                <h2
                  id="delete-category-title"
                  className="text-lg font-bold"
                >
                  Delete Category?
                </h2>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-foreground">
                    {deleteTarget.name}
                  </span>
                  ? This action cannot be undone.
                </p>
              </div>

            </div>

            <div className="mt-7 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={isPending}
                className="rounded-lg border px-5 py-2.5 text-sm font-medium transition hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={isPending}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                {isPending && (
                  <Loader2 size={16} className="animate-spin" />
                )}

                Delete Category
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}