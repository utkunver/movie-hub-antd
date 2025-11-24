import {useCallback, useEffect, useState} from "react";

interface FetchState<T> {
    data: T | null;
    isLoading: boolean;
    error: string | null;
}

export function useFetch<T = never>(endpoint: string, queryParams: Record<string, string>): FetchState<T> {

    const [data, setData] = useState<T | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const url = `${import.meta.env.VITE_TMDB_BASE_URL}${endpoint}`;
    const queryString = new URLSearchParams({
        api_key: import.meta.env.VITE_TMDB_API_KEY,
        ...queryParams,
    }).toString();
    const fullUrl = `${url}?${queryString}`;

    const fetchData = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(fullUrl)
            if (!response.ok) {
                throw new Error(response.statusText);
            }
            const json = await response.json();
            setData(json);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Bilinmeyen hata!");
            setData(null);
        } finally {
            setIsLoading(false);
        }
    }, [fullUrl])

    useEffect(() => {
        if (endpoint) {
            fetchData();
        }
    }, [fetchData, endpoint, queryParams.query]);
    return {data: data, isLoading, error};
}