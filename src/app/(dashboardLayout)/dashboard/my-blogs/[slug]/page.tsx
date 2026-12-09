import BlogDetails from "@/components/common/blog-details/BlogDetails";
import { getBlogBySlug } from "@/services/blog/blog.action";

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

//   if (!response?.data) {
//     notFound()
//   }

  return <BlogDetails blog={response.data} previouslink="/dashboard/my-blogs" />
}
