import { apiTmdb } from "@/service/api";
import { MovieDetails, MovieResult, PageResponse } from "@/types/movies";
import { usePaginatedQuery } from "./usePaginatedQuery";


export function useFilmes(){
    const buscarTopRated = async (page: number) => {
        const { data } = await apiTmdb.get<PageResponse<MovieResult>>(
            '/movie/top_rated',
            {
                params: {
                    language: "pt-BR",
                    page
                }
            }
        );

        return data;
    };
    
    const buscarNowPlaying = async (page: number) => {
        const { data } = await apiTmdb.get<PageResponse<MovieResult>>(
            '/movie/now_playing',
            {
                params: {
                    language: "pt-BR",
                    page
                }
            }
        );

        return data;
    };

    const buscarUpcoming = async (page: number) => {
        const { data } = await apiTmdb.get<PageResponse<MovieResult>>(
            '/movie/upcoming',
            {
                params: {
                    language: "pt-BR",
                    page
                }
            }
        );

        return data;
    };

    const buscarPorNome = async (query: string) => {
        const { data } = await apiTmdb.get<PageResponse<MovieResult>>('/search/movie', {
            params: {
                language: "pt-BR",
                include_adult: false,
                query: query.trim()
            }
        });
        return data;
    }

    const buscarDetalhesFilme = async (id: number) => {
        const { data } = await apiTmdb.get<MovieDetails>(`/movie/${id}`, {
            params: {
                language: "pt-BR",
                append_to_response: "recommendations"
            }
        })

        return data;
    }

    const topFilmesQuery =  usePaginatedQuery(
        ['filmes', 'top-rated'],
        buscarTopRated
    )

    const nowPlayingQuery = usePaginatedQuery(
        ['filmes', 'now_playing'],
        buscarNowPlaying
    )

    const upcomingQuery = usePaginatedQuery(
        ['filmes', 'upcoming'],
        buscarUpcoming
    )

    return {
        topFilmesQuery,
        nowPlayingQuery,
        upcomingQuery,
        buscarPorNome,
        buscarDetalhesFilme
    }
}