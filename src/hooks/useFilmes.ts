import { apiTmdb } from "@/service/api";
import { MovieResult, PageResponse } from "@/types/movies.tmdb";
import { useInfiniteQuery } from "@tanstack/react-query";

const DISCOVER_URL = "/discover/movie"

export function useFilmes(){
    const buscarTopRated = async (page: number) => {
        const { data } = await apiTmdb.get<PageResponse<MovieResult>>(
            DISCOVER_URL,
            {
                params: {
                    language: "pt-BR",
                    include_adult: false,
                    include_video: false,
                    page
                }
            }
        );

        return data;
    };

    const filmesQuery = useInfiniteQuery({
        queryKey: ["filmes", "top-rated"],

        initialPageParam: 1,

        queryFn: ({ pageParam }) => buscarTopRated(pageParam),

        getNextPageParam: (lastPage) => {
            if (lastPage.page >= lastPage.total_pages) {
                return undefined;
            }

            return lastPage.page + 1;
        }
    });

    return {
        filmesQuery
    }
}