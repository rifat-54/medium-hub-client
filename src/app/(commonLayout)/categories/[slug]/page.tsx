import CategoryDetails from "@/components/common/category-details/CategoryDetails";
import { getAllBlogs } from "@/services/blog/blog.action";

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

const Page = async ({ params }: PageProps) => {
    const { slug } = await params;

    const response = await getAllBlogs({
        categorySlug: slug,
        page: 1,
        limit: 9,
    });

    return (
        <CategoryDetails
            slug={slug}
            initialBlogs={response.data?.data ?? []}
            initialMeta={response.data?.meta ?? null}
        />
    );
};

export default Page;