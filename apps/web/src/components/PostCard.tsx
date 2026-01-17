import {FC} from "react";
import {Post} from "@/types";

type PostCardProps = {
  post: Post
}

export const PostCard: FC<PostCardProps> = ({ post }) => {
  return (
    <article className="border rounded-lg p-6 shadow hover:shadow-lg transition">
      <h2 className="text-2xl font-bold mb-2">
        {post.title}
      </h2>
      <p className="prose mb-4">
        {post.description}
      </p>
      <span className="inline-block bg-blue-200 text-blue-800 px-2 py-1 rounded">
        {post.tags}
      </span>
    </article>
  );
}
