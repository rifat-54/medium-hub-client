import BlogDetails from "@/components/common/blog-details/BlogDetails";
import { getBlogBySlug } from "@/services/blog/blog.action";
import { headers } from "next/headers";

interface BlogDetailsPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogDetailsPage({
  params,
}: BlogDetailsPageProps) {
  const { slug } = await params;

  const response = await getBlogBySlug(slug)

  const headersList=await headers()
 const pathName = headersList.get("x-pathname");
 console.log("pathName: > ", pathName)
//   if (!response?.data) {
//     notFound()
//   }

  return <BlogDetails blog={response.data} previouslink={"/admin/dashboard/all-blogs"} />
}
