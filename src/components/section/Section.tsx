"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { listFeed } from "@/lib/fetching";
import Card from "../ui/card";

const PAGE_LIMIT = 10;

const useListFeed = () => {
  return useInfiniteQuery({
    queryKey: ["list"],
    queryFn: async ({ pageParam = 1 }) => await listFeed(pageParam, PAGE_LIMIT),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage && lastPage.length === PAGE_LIMIT ? allPages.length + 1 : undefined,
  });
};

const CardLoadingSkeleton = () => {
  return (
    <div className="space-y-3 p-4 rounded-2xl shadow bg-white">
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 h-2 rounded bg-gray-200"></div>
        <div className="col-span-1 h-2 rounded bg-gray-200"></div>
      </div>
      <div className="h-2 rounded bg-gray-200"></div>
    </div>
  );
};

const Section = () => {
  const {
    data,
    isLoading,
    isError,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useListFeed();

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 auto-rows-auto gap-2">
        {[1, 2, 3, 4].map((i) => (
          <CardLoadingSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return <div className="text-red-600">Error: {(error as Error)?.message}</div>;
  }

  const items = data?.pages?.flat() ?? [];

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-2 auto-rows-auto gap-2">
        {items.map((item: any) => (
          <Card
            id={item.id}
            title={item.title}
            body={item.body}
            author={`User ${item.userId}`}
            key={item.id}
          />
        ))}
      </div>
      {hasNextPage && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className="self-center px-4 py-2 rounded bg-black text-white disabled:opacity-60"
        >
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
};

export default Section;
