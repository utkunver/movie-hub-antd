export interface Movie {
    id: string;
    title: string;
    poster_path: string | null;
    release_date: string;
    vote_average: number;
    overview: string;
}

export interface SearchTermContextType {
    searchTerm: string;
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}

export interface SearchResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export interface Genre {
    id: number;
    name: string;
}

export interface MovieDetail extends Movie {
    runtime: number | null;
    genres: Genre[];
    tagline: string | null;
    backdrop_path: string | null;
    original_title: string;
}

// Oyuncu/Ekip (Credits) API yanıtı
export interface Cast {
    id: number;
    name: string;
    character: string;
}

export interface Crew {
    id: number;
    name: string;
    job: string;
}

export interface MovieCredits {
    id: number;
    cast: Cast[];
    crew: Crew[];
}
