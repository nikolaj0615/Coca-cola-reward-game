import { useEffect, useState } from "react";
import type { AxiosResponse } from "axios";

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export const usePaginatedFetch = <T>(
    apiFunc: (page: number, limit: number) => Promise<AxiosResponse<PaginatedResponse<T>>>
) => {
    const [data, setData] = useState<T[]>([]);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = () => {
        setLoading(true);
        setError(null);
        apiFunc(page, limit)
            .then((res) => {
                setData(res.data.data);
                setTotal(res.data.total);
                setTotalPages(res.data.totalPages);
            })
            .catch((err: any) => setError(err.response?.data?.message || 'Greška'))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchData();
    }, [page, limit]);

    return { data, total, totalPages, page, limit, setPage, setLimit, loading, error, refetch: fetchData };
};