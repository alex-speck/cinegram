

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

export interface MovieDetails {
    backdrop_path: string,
    belongs_to_collection: MovieCollection,
    budget: number,
    genres: Genre[],
    homepage: string,
    id: number,
    original_title: string,
    overview: string,
    poster_path: string,
    production_companies: ProductionCompany[],
    release_date: string,
    revenue: number,
    runtime: number,
    status: string,
    tagline: string,
    title: string,
    vote_average: number,
    vote_count: number,

    recommendations?: PageResponse<MovieResult>,
    
}

export interface MovieCollection {
    id: number,
    name: string,
    poster_path: string,
    backdrop_path: string
}

export interface PageResponse<T> {
    page: number,
    results: T[],
    total_pages: number,
    total_results: number
}

interface Genre {
    id: number,
    name: string
}

interface ProductionCompany {
    id: number,
    logo_path: string,
    name: string
}