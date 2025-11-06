import { getPost } from "@/lib/fetching";
import LikeButton from "../../../components/ui/toggle-like";

interface PageProps {
  params: Promise<{ detail: string }>;
}

export default async function PostDetailPage({ params }: PageProps) {
  const { detail } = await params;
  const post = await getPost(detail);

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 bg-white p-4 rounded-2xl text-black">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-500 mb-6">by User {post.userId}</p>
      <p className="text-lg text-gray-800 mb-6">{post.body}</p>
      <LikeButton />
    </div>
  );
}
