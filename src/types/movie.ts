// 1. Temel Film Yapısı (Arama sonuçlarında gelen veriler)
export interface Movie {
    id: number;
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

// İzleme Listesi Öğesi (Veritabanına kaydedilen yapı)
// Temel Movie yapısına ek olarak izlenme durumu ve eklenme tarihi barındırır.
export interface WatchlistItem extends Movie {
    isWatched: boolean;
    addedAt: number; // Sıralama için Timestamp (Date.now())
}

// IndexedDB kullandığımız için fonksiyonlar artık Promise (asenkron) döner.
export interface WatchlistContextType {
    watchlist: WatchlistItem[];
    addMovie: (movie: Movie) => Promise<void>;
    removeMovie: (id: number) => Promise<void>;
    toggleWatched: (id: number) => Promise<void>;
}

// Yeni Interface 1: Context'in içindeki verinin yapısı (State)
export interface ModalState {
    isOpen: boolean;       // Modal açık mı? (true/false)
    selectedMovieId: string | null; // Seçilen filmin ID'si. Hiçbiri seçili değilse null.
}

// Yeni Interface 2: Context'in dışarıya açtığı değerler ve fonksiyonlar (Value)
export interface ModalContextType extends ModalState {
    // Modal'ı açmak ve ID'yi belirlemek için fonksiyon
    openModal: (id: string) => void;

    // Modal'ı kapatmak ve ID'yi sıfırlamak için fonksiyon
    closeModal: () => void;
}

// Watchlist filtrelerinin ve sıralama değerlerinin tipi
export interface FilterSortState {
    filter: 'all' | 'watched' | 'unwatched';
    sort: 'date' | 'sortdec' | 'sort';
}

// Context'in dışarıya açtığı değerler ve fonksiyonlar
export interface FilterSortContextType extends FilterSortState {
    setFilterSort: (values: FilterSortState) => void;
}