import { useState, useEffect, useRef } from 'react';

interface UseFetchResult<T> {
    data: T | null;
    loading: boolean;
    error: Error | null;
    refetch: () => void;
}

/**
 * Custom hook for data fetching with loading and error states
 * Automatically handles cleanup and abort on unmount
 * 
 * @param url - The URL to fetch from
 * @param options - Fetch options
 * @returns Object with data, loading, error, and refetch function
 * 
 * @example
 * const { data, loading, error, refetch } = useFetch<User[]>('/api/users');
 * 
 * if (loading) return <Spinner />;
 * if (error) return <Error message={error.message} />;
 * return <UserList users={data} onRefresh={refetch} />;
 */
export function useFetch<T>(
    url: string,
    options?: RequestInit
): UseFetchResult<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<Error | null>(null);
    const abortControllerRef = useRef<AbortController | null>(null);

    const fetchData = async () => {
        setLoading(true);
        setError(null);

        // Abort previous request if it exists
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        // Create new abort controller for this request
        const abortController = new AbortController();
        abortControllerRef.current = abortController;

        try {
            const response = await fetch(url, {
                ...options,
                signal: abortController.signal,
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setData(result);
            setError(null);
        } catch (err) {
            if (err instanceof Error) {
                // Don't set error state for aborted requests
                if (err.name !== 'AbortError') {
                    setError(err);
                }
            } else {
                setError(new Error('An unknown error occurred'));
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();

        // Cleanup: abort fetch on unmount
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [url]);

    return { data, loading, error, refetch: fetchData };
}
