

export interface MovieResult {
    adult: boolean,
    backdrop_path: string,
    genre_ids: number[],
    id: number,
    title: string,
    original_language: string,
    original_title: string,
    overview: string,
    popularity: number,
    poster_path: string,
    release_date: string,
    vote_average: number,
    vote_count: number
}

export interface PageResponse<T> {
    page: number,
    results: T[],
    total_pages: number,
    total_results: number
}