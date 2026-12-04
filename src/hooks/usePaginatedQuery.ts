
import { PageResponse } from "@/types/movies";
import { useInfiniteQuery } from "@tanstack/react-query";

export function usePaginatedQuery<T>(
  queryKey: string[],
  fn: (page: number) => Promise<PageResponse<T>>
) {
  return useInfiniteQuery({
    queryKey,
    initialPageParam: 1,
    queryFn: ({ pageParam }) => fn(pageParam),
    getNextPageParam: (lastPage) => {
      if (lastPage.page >= lastPage.total_pages) {
        return undefined;
      }

      return lastPage.page + 1;
    },
  });
}