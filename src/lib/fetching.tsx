export const listFeed = async (page: number, limit: number) => {
  try {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`
    );
    return await res.json();
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getPost = async (id: string | number) => {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) throw new Error("Failed to fetch post");
  return res.json();
};
