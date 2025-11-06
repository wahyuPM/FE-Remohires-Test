import React from "react";
import Link from "next/link";

interface FeedData {
  id: number;
  title: string;
  body: string;
  author?: string;
}

const card: React.FC<FeedData> = ({ id, title, body, author }) => {
  return (
    <div className="shadow-sm rounded-2xl border bg-white p-4 relative">
      <Link className="absolute w-full h-full" href={`/posts/${id}`}></Link>
      <h4 className="font-semibold text-[20px] mb-2 text-black">{title}</h4>
      <p className="text-sm text-gray-500 mb-2">
        {author ? `by ${author}` : null}
      </p>
      <p className="text-base text-gray-700">{body}</p>
    </div>
  );
};

export default card;
