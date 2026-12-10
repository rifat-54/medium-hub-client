
import AllCategories from "@/components/dashboard/admin/category/AllCategories";
import { getAllCategories } from "@/services/category/category.action";

export default async function CategoriesPage() {
  const result = await getAllCategories();

  return (
    <AllCategories categories={result.data || []} />
  );
}