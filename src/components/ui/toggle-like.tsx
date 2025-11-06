'use client';

import { useState } from 'react';

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  return (
    <button
      onClick={() => setLiked((v) => !v)}
      className={`px-4 py-2 rounded border ${liked ? 'bg-pink-500 text-white border-pink-500' : 'bg-white text-pink-600 border-pink-500'}`}
    >
      {liked ? 'Liked' : 'Like'}
    </button>
  );
}
